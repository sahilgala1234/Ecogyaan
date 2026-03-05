import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700', '800'] });

export const metadata = {
  title: 'EcoYaan – Sustainable Checkout',
  description: 'Complete your eco-friendly purchase in just a few steps. Fast, secure, and carbon-neutral checkout.',
  keywords: 'sustainable, eco-friendly, checkout, bamboo, reusable, green',
  openGraph: {
    title: 'EcoYaan – Sustainable Checkout',
    description: 'Shop sustainably with EcoYaan. Fast & secure checkout.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
