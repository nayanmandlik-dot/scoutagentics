import type { Metadata } from 'next';
import NotFoundPage, { metadata as pageMetadata } from './(site)/(resources)/not-found-page/page';

// URLs that match no page at all. The site and the blog each have their own root layout, so this file
// provides the document itself and reuses the site's 404 design (the /not-found-page page).
export const metadata: Metadata = {
  title: pageMetadata.title,
  description: pageMetadata.description,
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/Images/favicon-96x96.png', type: 'image/png', sizes: '96x96' },
      { url: '/Images/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: { url: '/Images/logoforios.png', sizes: '180x180' },
  },
};

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- this file is its own root layout */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400..800&display=swap" />
      </head>
      <body><NotFoundPage /></body>
    </html>
  );
}
