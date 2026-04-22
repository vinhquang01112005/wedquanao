'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { PRODUCTS } from '@/lib/mock-data';
import { ProductCard } from '../shop/product-card';

export function FeaturedProducts() {
  // Taking first 4 products for featured section
  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto w-full">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-3xl md:text-4xl font-serif text-stone-900">Selected Pieces</h2>
          <p className="text-xs text-stone-400 mt-1 uppercase tracking-[0.2em]">Curated by Style Experts</p>
        </div>
        <Link 
          href="/shop" 
          className="text-[10px] uppercase tracking-[0.3em] font-bold border-b border-stone-200 pb-2 hover:border-stone-900 transition-colors"
        >
          View All
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
