'use client';

import React from 'react';
import Link from 'next/image'; // Wait, I meant Image
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { FEATURED_COLLECTION } from '@/lib/mock-data';

export function CollectionShowcase() {
  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative h-[500px] md:h-[700px] group">
          <Image 
            src={FEATURED_COLLECTION.image} 
            alt={FEATURED_COLLECTION.name} 
            fill 
            className="object-cover transition-transform duration-1000 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-8 left-8 bg-white/60 backdrop-blur-xl border border-white/40 p-6 md:p-10 shadow-2xl max-w-xs md:max-w-md">
            <span className="text-[10px] uppercase tracking-[0.4em] text-stone-500 font-semibold mb-4 block">New Collection</span>
            <h2 className="text-3xl md:text-5xl font-serif tracking-tight text-stone-900 mb-6">{FEATURED_COLLECTION.name}</h2>
            <p className="text-sm text-stone-600 font-light leading-relaxed mb-8">
              {FEATURED_COLLECTION.description}
            </p>
            <button className="px-8 py-4 bg-stone-900 text-white text-[10px] uppercase tracking-widest font-bold hover:bg-stone-800 transition-colors">
              Explore Collection
            </button>
          </div>
        </div>
        
        <div className="space-y-12">
          <div className="grid grid-cols-2 gap-6">
            <div className="relative aspect-[4/5] overflow-hidden bg-stone-100">
              <Image 
                src="https://images.unsplash.com/photo-1549062335-9610b64be108?q=80&w=1000" 
                alt="Collection detail" 
                fill 
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden bg-stone-100 mt-12 border-4 border-white shadow-xl">
              <Image 
                src="https://images.unsplash.com/photo-1594751439417-df7a5dec0354?q=80&w=1000" 
                alt="Collection detail" 
                fill 
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          
          <div className="space-y-6 max-w-md">
            <h3 className="text-2xl font-serif text-stone-900">Timeless Design</h3>
            <p className="text-sm text-stone-500 font-light leading-relaxed">
              Our Modern Heritage collection draws inspiration from classic silhouettes, 
              bringing them into the contemporary era with premium materials and thoughtful details.
            </p>
            <p className="text-sm text-stone-900 font-medium italic border-l-2 border-stone-900 pl-4">
              &quot;The Art of Pure Form is not a destination, but a curated journey of style.&quot;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
