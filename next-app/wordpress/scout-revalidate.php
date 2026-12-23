<?php
/**
 * Plugin Name: Scout website revalidation
 * Description: Tells the Next.js website to refresh its blog pages whenever a post, category, tag or author changes.
 * Version:     1.0.0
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
