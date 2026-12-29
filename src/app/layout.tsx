import type { Metadata, Viewport } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const display = Fraunces({ subsets: ['latin'], variable: '--font-display', display: 'swap' });

const description =
  'Lumina is an autonomous customer support platform. It tracks orders, changes payments, handles refunds and cancellations, and hands sensitive decisions to your team.';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: { default: 'Lumina: customer support that resolves, not just replies', template: '%s · Lumina' },
  description,
  openGraph: { title: 'Lumina: customer support that resolves', description, type: 'website', siteName: 'Lumina' },
  twitter: { card: 'summary_large_image', title: 'Lumina: customer support that resolves', description },
};

export const viewport: Viewport = { themeColor: '#F7F3EA', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-bottle px-4 py-2 text-sm text-cream-50 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
