import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.scoutagentics.com'),
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/Images/favicon-96x96.png', type: 'image/png', sizes: '96x96' },
      { url: '/Images/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: { url: '/Images/logoforios.png', sizes: '180x180' },
  },
};

export default function BlogRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US">
      <body>{children}</body>
    </html>
  );
}
