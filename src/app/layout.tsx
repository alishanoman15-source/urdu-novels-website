import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/context/CartContext'; // NEW import
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata: Metadata = {
  title: 'NovelVerse Publications | Premium Urdu Literature & Novels',
  description: 'Official publisher and store for classic and modern Urdu novels across Social, Suspense, Islamic, and Historical genres.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen bg-[#FAF6F0] text-slate-900 antialiased">
        <CartProvider> {/* NEW wrapper */}
          <Navbar />
          <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}