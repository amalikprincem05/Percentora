import type { Metadata } from 'next';
import Script from 'next/script';
import { Poppins } from 'next/font/google';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '@/styles/globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://percentora.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Percentora - Fast Percentage, Discount & Ratio Calculators',
    template: '%s | Percentora',
  },
  description:
    'Instant, accurate online calculators for percentages, percentage increase & decrease, shopping discounts, and ratios with step-by-step formulas and practical examples.',
  icons: {
    icon: '/favicon.svg',
  },
  alternates: {
    canonical: '/',
  },
  verification: {
    google: 'ypol7b6rZJMzviTeF6FoKwOlNf2-ftc25-t0ku4N7Ng',
  },
  openGraph: {
    type: 'website',
    siteName: 'Percentora',
    title: 'Percentora - Fast Percentage, Discount & Ratio Calculators',
    description:
      'Compute percentages, discounts, growth rates, and ratios effortlessly with clear formulas and step-by-step breakdowns.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-P2FTDVPJ"
          strategy="afterInteractive"
        />
        <Script id="google-tag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
      </head>
      <body className="d-flex flex-column min-vh-100">
        <Navbar />
        <main className="flex-grow-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}