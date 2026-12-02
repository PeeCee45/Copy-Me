
import './globals.css';

export const metadata = {
  metadataBase: new URL('https://copyme-web.vercel.app'),

  title: 'Copy Me: copy here, paste there',

  description:
    'Copy on one device and paste on another. Copy Me syncs your clipboard between your computer and phone over WiFi.',

  openGraph: {
    title: 'Copy Me: copy here, paste there',
    description:
      'Copy on one device and paste on another. Copy Me syncs your clipboard between your computer and phone over WiFi.',
    url: 'https://copyme-web.vercel.app',
    siteName: 'Copy Me',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Copy Me - Sync your clipboard across devices',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Copy Me: copy here, paste there',
    description:
      'Copy on one device and paste on another. Copy Me syncs your clipboard between your computer and phone over WiFi.',
    images: ['/images/og-image.png'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
