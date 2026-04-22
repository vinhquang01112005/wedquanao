'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Search, 
  User, 
  Heart, 
  ShoppingBag, 
  Menu, 
  X,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import Image from 'next/image';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'Shop', href: '/shop' },
  { name: 'New Arrival', href: '/shop?filter=new' },
  { name: 'Collection', href: '/collections' },
  { name: 'About', href: '/about' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { cart, cartCount, removeFromCart, updateQuantity, cartTotal } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={cn(
        "fixed top-4 left-0 right-0 z-50 transition-all duration-500 px-4 md:px-8",
        isScrolled ? "top-2" : "top-4"
      )}
    >
      <div className={cn(
        "max-w-6xl mx-auto flex items-center justify-between px-8 py-4 transition-all duration-500",
        isScrolled 
          ? "bg-white/40 backdrop-blur-md border border-white/30 rounded-full shadow-lg" 
          : "bg-white/20 backdrop-blur-sm border border-white/10 rounded-full shadow-sm"
      )}>
        {/* Mobile Menu Trigger */}
        <button 
          className="md:hidden p-2 -ml-2 text-stone-900"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-12">
          {/* Logo */}
          <Link 
            href="/" 
            className="text-xl md:text-2xl font-serif tracking-tighter font-bold text-stone-900"
          >
            AESTHET.
          </Link>

          {/* Navigation - Desktop */}
          <nav className="hidden lg:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className={cn(
                  "text-[11px] font-medium uppercase tracking-widest transition-colors hover:text-stone-900",
                  pathname === link.href ? "text-stone-900 font-bold border-b border-stone-900" : "text-stone-500"
                )}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          <button className="p-2 hover:bg-white/40 rounded-full transition-colors hidden sm:block text-stone-800">
            <Search className="w-4 h-4" />
          </button>
          <button className="p-2 hover:bg-white/40 rounded-full transition-colors hidden sm:block text-stone-800">
            <User className="w-4 h-4" />
          </button>
          
          {/* Cart Drawer */}
          <Sheet>
            <SheetTrigger render={
              <button className="p-2 hover:bg-neutral-100 rounded-full transition-colors relative">
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 bg-neutral-900 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>
            } />
            <SheetContent className="w-full sm:max-w-md p-0 flex flex-col">
              <SheetHeader className="p-6 border-b">
                <SheetTitle className="font-serif text-2xl">Shopping Bag ({cartCount})</SheetTitle>
              </SheetHeader>
              
              {cart.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
                  <ShoppingBag className="w-12 h-12 text-neutral-300 mb-4" />
                  <p className="text-neutral-500 mb-8">Your bag is currently empty.</p>
                  <Button variant="outline" className="rounded-none px-8 uppercase tracking-widest text-xs">
                    Start Shopping
                  </Button>
                </div>
              ) : (
                <>
                  <ScrollArea className="flex-1">
                    <div className="p-6 space-y-6">
                      {cart.map((item) => (
                        <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="flex space-x-4">
                          <div className="relative w-20 h-24 bg-neutral-100 flex-shrink-0">
                            <Image 
                              src={item.images[0]} 
                              alt={item.name} 
                              fill 
                              className="object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <div className="flex-1 flex flex-col justify-between py-1">
                            <div>
                              <div className="flex justify-between items-start">
                                <h4 className="text-sm font-medium pr-4">{item.name}</h4>
                                <button 
                                  onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)}
                                  className="text-neutral-400 hover:text-neutral-900"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </div>
                              <p className="text-xs text-neutral-500 mt-1 uppercase tracking-tighter">
                                {item.selectedSize ? `Size: ${item.selectedSize}` : ''} 
                                {item.selectedColor ? ` | Color: ${item.selectedColor}` : ''}
                              </p>
                              <div className="flex items-center space-x-3 mt-2">
                                <button 
                                  onClick={() => updateQuantity(item.id, item.quantity - 1, item.selectedSize, item.selectedColor)}
                                  className="w-6 h-6 border flex items-center justify-center text-xs hover:bg-neutral-50"
                                >
                                  -
                                </button>
                                <span className="text-xs">{item.quantity}</span>
                                <button 
                                  onClick={() => updateQuantity(item.id, item.quantity + 1, item.selectedSize, item.selectedColor)}
                                  className="w-6 h-6 border flex items-center justify-center text-xs hover:bg-neutral-50"
                                >
                                  +
                                </button>
                              </div>
                            </div>
                            <p className="text-sm font-medium">
                              ${(item.salePrice || item.price) * item.quantity}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                  
                  <div className="p-6 border-t bg-neutral-50">
                    <div className="flex justify-between mb-4">
                      <span className="text-sm text-neutral-500 uppercase tracking-widest">Subtotal</span>
                      <span className="text-lg font-serif">${cartTotal}</span>
                    </div>
                    <p className="text-xs text-neutral-400 mb-6 italic">Shipping and taxes calculated at checkout.</p>
                    <Link href="/checkout" className="w-full">
                      <Button className="w-full rounded-none bg-neutral-900 text-white py-6 uppercase tracking-[0.2em] text-xs hover:bg-neutral-800">
                        Proceed to Checkout
                      </Button>
                    </Link>
                  </div>
                </>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-white md:hidden"
          >
            <div className="flex flex-col h-full p-8">
              <div className="flex justify-between items-center mb-12">
                <span className="text-2xl font-serif">AURA</span>
                <button onClick={() => setIsMobileMenuOpen(false)}>
                  <X className="w-7 h-7" />
                </button>
              </div>
              
              <nav className="flex flex-col space-y-8">
                {NAV_LINKS.map((link) => (
                  <Link 
                    key={link.name} 
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-3xl font-serif flex items-center justify-between group"
                  >
                    {link.name}
                    <ChevronRight className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                ))}
              </nav>

              <div className="mt-auto pt-8 border-t space-y-6">
                <div className="flex space-x-6">
                  <Link href="#" className="text-sm uppercase tracking-widest">Login</Link>
                  <Link href="#" className="text-sm uppercase tracking-widest">Search</Link>
                  <Link href="#" className="text-sm uppercase tracking-widest">Wishlist</Link>
                </div>
                <p className="text-xs text-neutral-400">© 2024 AURA FASHION. All rights reserved.</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
