import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/hooks/use-cart';
import { Toaster } from '@/components/ui/sonner';
import { cn } from '@/lib/utils';
import { QuickChat } from '@/components/layout/quick-chat';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: 'Aura Fashion | Minimal Luxury Clothing Store',
  description: 'Experience modern heritage with our curated collection of premium clothing and accessories.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cn(inter.variable, playfair.variable)}>
      <body suppressHydrationWarning className="font-sans antialiased text-stone-900 bg-background selection:bg-stone-200">
        <CartProvider>
          {children}
          <QuickChat />
          <Toaster position="top-right" />
        </CartProvider>
      </body>
    </html>
  );
}
