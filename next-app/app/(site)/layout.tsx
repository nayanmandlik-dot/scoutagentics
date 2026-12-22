import type { Metadata } from 'next';

export const metadata: Metadata = {
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/Images/favicon-96x96.png', type: 'image/png', sizes: '96x96' },
      { url: '/Images/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: { url: '/Images/logoforios.png', sizes: '180x180' },
  },
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400..800&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
