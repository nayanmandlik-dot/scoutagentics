function openGmailCompose() {
  const gmailUrl =
    'https://mail.google.com/mail/?view=cm&fs=1&to=sales@anisolutions.com';

  window.open(
    gmailUrl,
    'gmailCompose',
    'width=700,height=650,resizable=yes,scrollbars=yes'
  );
}