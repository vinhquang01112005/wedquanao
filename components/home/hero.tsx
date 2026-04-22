'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-stone-200">
      {/* Background with Gradients and Image */}
      <div className="absolute inset-0 bg-gradient-to-tr from-stone-300 via-stone-200 to-stone-100">
        <Image 
          src="https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?q=80&w=2000" 
          alt="High Fashion Editorial" 
          fill 
          priority 
          className="object-cover object-center mix-blend-multiply opacity-50 transition-opacity duration-1000"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Content Area - Editorial Layout */}
      <div className="relative h-full w-full max-w-7xl mx-auto flex items-end p-8 md:p-16 lg:p-24 pb-32">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl space-y-6"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-stone-500 font-semibold">
            Spring / Summer 2024
          </p>
          <h1 className="text-6xl md:text-8xl font-serif leading-[0.85] text-stone-900 tracking-tighter">
            The Art of<br />
            <span className="italic">Pure Form.</span>
          </h1>
          <p className="max-w-md text-stone-600 leading-relaxed text-sm md:text-base">
            Discover our curated collection of architectural silhouettes and premium natural fabrics designed for the modern wardrobe.
          </p>
          <div className="pt-6 flex flex-col sm:flex-row gap-4">
            <Link href="/shop">
              <button className="px-12 py-5 bg-stone-900 text-white text-[10px] tracking-[0.3em] uppercase hover:bg-stone-800 transition-all shadow-xl">
                Explore Collection
              </button>
            </Link>
            <Link href="/collections">
              <button className="px-12 py-5 bg-white/40 backdrop-blur-md border border-white/30 text-stone-900 text-[10px] tracking-[0.3em] uppercase hover:bg-white/60 transition-all">
                Lookbook
              </button>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Frosted Glass Side Decor for Desktop */}
      <div className="hidden lg:block absolute top-1/2 right-12 -translate-y-1/2 w-80 h-[60vh] bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl p-8">
        <div className="h-full flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-[10px] uppercase tracking-widest text-stone-500">Highlighted</span>
            <h3 className="text-xl font-serif text-stone-900">Structured Wool Blazer</h3>
            <div className="aspect-[3/4] bg-stone-300 relative overflow-hidden">
               <Image 
                 src="https://images.unsplash.com/photo-1548883354-94bcfe321cbb?q=80&w=800"
                 alt="Featured Product"
                 fill
                 className="object-cover"
                 referrerPolicy="no-referrer"
               />
            </div>
          </div>
          <div className="flex justify-between items-end">
            <span className="text-sm font-semibold text-stone-900">$490.00</span>
            <Link href="/shop" className="text-[9px] uppercase tracking-widest border-b border-stone-300 pb-1 hover:border-stone-900 transition-colors">Details</Link>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <div className="w-px h-12 bg-stone-400/50" />
      </motion.div>
    </section>
  );
}
