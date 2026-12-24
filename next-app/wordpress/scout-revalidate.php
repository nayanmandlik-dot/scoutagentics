<?php
/**
 * Plugin Name: Scout website revalidation
 * Description: Tells the Next.js website to refresh its blog pages whenever a post, category, tag or author changes,
 *              and keeps the posts' view counts going now that the website, not WordPress, shows the posts.
 * Version:     1.1.0
 *
 * Install: copy this file to wp-content/mu-plugins/ (create the folder if needed); must-use plugins load
 * automatically. Then add these two lines to wp-config.php, above "That's all, stop editing!":
 *
 *   define( 'SCOUT_REVALIDATE_URL', 'https://www.scoutagentics.com/api/revalidate' );
 *   define( 'SCOUT_REVALIDATE_SECRET', 'the same long random value as REVALIDATE_SECRET on the website' );
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Remembers that something changed; one request is sent at the end of the page load. */
function scout_revalidate_mark() {
	$GLOBALS['scout_revalidate_pending'] = true;
}

/** Publishing, unpublishing, scheduling going live, trashing and restoring. */
add_action( 'transition_post_status', function ( $new_status, $old_status, $post ) {
	if ( 'post' === $post->post_type && ( 'publish' === $new_status || 'publish' === $old_status ) ) {
		scout_revalidate_mark();
	}
}, 10, 3 );

/** Edits to a published post, including its featured image, categories and tags. */
add_action( 'save_post_post', function ( $post_id, $post ) {
	if ( ! wp_is_post_revision( $post_id ) && ! wp_is_post_autosave( $post_id ) && 'publish' === $post->post_status ) {
		scout_revalidate_mark();
	}
}, 10, 2 );

/** Permanent deletion. */
add_action( 'deleted_post', function ( $post_id, $post ) {
	if ( $post && 'post' === $post->post_type ) {
		scout_revalidate_mark();
	}
}, 10, 2 );

/** Categories and tags: created, renamed or deleted. */
foreach ( array( 'created_term', 'edited_term', 'delete_term' ) as $scout_hook ) {
	add_action( $scout_hook, function ( $term_id, $tt_id, $taxonomy ) {
		if ( in_array( $taxonomy, array( 'category', 'post_tag' ), true ) ) {
			scout_revalidate_mark();
		}
	}, 10, 3 );
}

/** Author name, biography or picture. */
add_action( 'profile_update', 'scout_revalidate_mark' );

/* ------------------------------------------------------------------ view counts */

/**
 * The post meta field the theme (Jannah) keeps its view counter in. WordPress used to add one each time
 * it showed a post; the website now shows posts, so it adds the reads through the route below instead.
 */
function scout_views_key() {
	return apply_filters( 'TieLabs/views_meta_field', 'tie_views' );
}

add_action( 'rest_api_init', function () {
	// Each post in the REST API gets "views": the counter's current value.
	register_rest_field( 'post', 'views', array(
		'get_callback' => function ( $post ) {
			return (int) get_post_meta( $post['id'], scout_views_key(), true );
		},
		'schema'       => array( 'type' => 'integer', 'context' => array( 'view', 'embed' ), 'readonly' => true ),
	) );

	// POST /wp-json/scout/v1/views/<id> adds one read. Only the website may call it: it sends the shared secret.
	register_rest_route( 'scout/v1', '/views/(?P<id>\d+)', array(
		'methods'             => 'POST',
		'permission_callback' => function ( $request ) {
			return defined( 'SCOUT_REVALIDATE_SECRET' )
				&& hash_equals( SCOUT_REVALIDATE_SECRET, (string) $request->get_header( 'x-scout-secret' ) );
		},
		'callback'            => function ( $request ) {
			$post = get_post( (int) $request['id'] );
			if ( ! $post || 'post' !== $post->post_type || 'publish' !== $post->post_status ) {
				return new WP_Error( 'scout_no_post', 'No published post with that id.', array( 'status' => 404 ) );
			}
			$key   = scout_views_key();
			$views = (int) get_post_meta( $post->ID, $key, true ) + 1;
			// Changing post meta does not trigger save_post, so a read never refreshes the website's pages.
			update_post_meta( $post->ID, $key, $views );
			return array( 'views' => $views );
		},
	) );
} );

/* ------------------------------------------------------------------ sending the refresh */

add_action( 'shutdown', function () {
	if ( empty( $GLOBALS['scout_revalidate_pending'] ) || ! defined( 'SCOUT_REVALIDATE_URL' ) || ! defined( 'SCOUT_REVALIDATE_SECRET' ) ) {
		return;
	}
	$response = wp_remote_post( SCOUT_REVALIDATE_URL, array(
		'timeout' => 5,
		'headers' => array(
			'Content-Type'        => 'application/json',
			'x-revalidate-secret' => SCOUT_REVALIDATE_SECRET,
		),
		'body'    => wp_json_encode( array( 'source' => 'wordpress' ) ),
	) );
	if ( is_wp_error( $response ) || 200 !== wp_remote_retrieve_response_code( $response ) ) {
		error_log( 'Scout revalidation failed: ' . ( is_wp_error( $response ) ? $response->get_error_message() : wp_remote_retrieve_response_code( $response ) ) );
	}
} );
