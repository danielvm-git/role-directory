import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';

export const metadata: Metadata = {
  title: 'Role Directory',
  description: 'Global Role Directory Application',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script
          src="https://stats.danielvm.net/script.js"
          data-website-id="990ff154-84a5-4dad-9570-495e13de7d3b"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}

