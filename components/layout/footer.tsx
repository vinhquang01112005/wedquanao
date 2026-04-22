'use client';

import React from 'react';
import Link from 'next/link';
import { Instagram, Twitter, Facebook, Youtube, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-50 border-t border-stone-200 pt-24 pb-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
          {/* Brand Info */}
          <div className="space-y-6">
            <h2 className="text-3xl font-serif tracking-tighter font-bold">AESTHET.</h2>
            <p className="text-sm text-stone-500 leading-relaxed max-w-xs">
              Modern heritage and timeless elegance. We craft pieces that transition seamlessly through the seasons of your life.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="w-10 h-10 border border-stone-200 rounded-full flex items-center justify-center hover:bg-stone-900 hover:text-white transition-all">
                <Instagram className="w-4 h-4" />
              </Link>
              <Link href="#" className="w-10 h-10 border border-stone-200 rounded-full flex items-center justify-center hover:bg-stone-900 hover:text-white transition-all">
                <Twitter className="w-4 h-4" />
              </Link>
              <Link href="#" className="w-10 h-10 border border-stone-200 rounded-full flex items-center justify-center hover:bg-stone-900 hover:text-white transition-all">
                <Youtube className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-stone-400">Shop</h4>
            <ul className="space-y-4 font-medium">
              <li><Link href="/shop?category=Men" className="text-sm hover:text-stone-500 transition-colors">Men&apos;s Collection</Link></li>
              <li><Link href="/shop?category=Women" className="text-sm hover:text-stone-500 transition-colors">Women&apos;s Collection</Link></li>
              <li><Link href="/shop?category=Accessories" className="text-sm hover:text-stone-500 transition-colors">Accessories</Link></li>
              <li><Link href="/shop?filter=new" className="text-sm hover:text-stone-500 transition-colors">New Arrivals</Link></li>
              <li><Link href="/shop?filter=sale" className="text-sm text-amber-700 hover:text-amber-500 transition-colors">Season Sale</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-stone-400">Support</h4>
            <ul className="space-y-4 font-medium">
              <li><Link href="#" className="text-sm hover:text-stone-500 transition-colors">Shipping Policy</Link></li>
              <li><Link href="#" className="text-sm hover:text-stone-500 transition-colors">Returns & Exchanges</Link></li>
              <li><Link href="#" className="text-sm hover:text-stone-500 transition-colors">Size Guide</Link></li>
              <li><Link href="#" className="text-sm hover:text-stone-500 transition-colors">Track Order</Link></li>
              <li><Link href="#" className="text-sm hover:text-stone-500 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-stone-400">Newsletter</h4>
            <p className="text-sm text-stone-500 font-light leading-relaxed">Subscribe to receive updates, access to exclusive deals, and more.</p>
            <form className="relative">
              <Input 
                type="email" 
                placeholder="Email Address" 
                className="rounded-none border-0 border-b border-stone-300 bg-transparent px-0 focus-visible:ring-0 focus-visible:border-stone-900 transition-all placeholder:text-stone-400"
              />
              <button 
                type="submit" 
                className="absolute right-0 top-1/2 -translate-y-1/2 hover:translate-x-1 transition-transform"
              >
                <ArrowUpRight className="w-5 h-5 text-stone-900" />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-stone-200 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 text-stone-400">
          <p className="text-[10px] uppercase tracking-widest font-bold">
            © {currentYear} AESTHET. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center space-x-8">
            <Link href="#" className="text-[10px] uppercase tracking-widest hover:text-stone-900 transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-[10px] uppercase tracking-widest hover:text-stone-900 transition-colors">Terms of Service</Link>
            <button className="text-[10px] uppercase tracking-widest hover:text-stone-900 transition-colors font-bold">• VIETNAM (VND ₫)</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
