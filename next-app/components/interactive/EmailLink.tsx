'use client';

const GMAIL_COMPOSE = 'https://mail.google.com/mail/?view=cm&fs=1&to=sales@anisolutions.com';

/** Sales address: opens a new message in a small Gmail window. */
export default function EmailLink() {
  return (
    <a
      href="#"
      onClick={(e) => {
        e.preventDefault();
        window.open(GMAIL_COMPOSE, 'gmailCompose', 'width=700,height=650,resizable=yes,scrollbars=yes');
      }}
    >
      {' sales@anisolutions.com '}
    </a>
  );
}
