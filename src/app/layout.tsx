import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#121212',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  title: 'Deepanshu Singh | Portfolio',
  description: 'An Awwwards-level Scrollytelling Personal Portfolio.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{ scrollBehavior: 'smooth' }}>
      <body className={`font-sans bg-[#121212] text-white antialiased selection:bg-indigo-500/30`}>
        {children}
      </body>
    </html>
  );
}
