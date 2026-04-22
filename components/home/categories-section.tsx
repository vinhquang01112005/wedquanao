'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'motion/react';
import { CATEGORIES } from '@/lib/mock-data';

export function CategoriesSection() {
  return (
    <section className="py-24 px-6 md:px-12 bg-stone-50 border-y border-stone-200">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="flex justify-between items-end">
          <div className="space-y-1">
            <h2 className="text-3xl md:text-4xl font-serif text-stone-900">Collections</h2>
            <p className="text-xs text-stone-400 uppercase tracking-[0.2em] font-semibold">Diverse Styles for Every Persona</p>
          </div>
          <Link href="/shop" className="hidden sm:block text-[10px] uppercase tracking-widest font-bold border-b border-stone-300 pb-1 hover:border-stone-900 transition-colors">
            Shop All
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((category, index) => (
            <Link 
              key={category.id} 
              href={`/shop?category=${category.name}`}
              className="group relative h-[60vh] overflow-hidden block"
            >
              <Image 
                src={category.image} 
                alt={category.name} 
                fill 
                className="object-cover transition-transform duration-1000 group-hover:scale-105 group-hover:brightness-90"
                referrerPolicy="no-referrer"
              />
              
              <div className="absolute top-6 left-6 right-6 bottom-6 border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="absolute inset-0 p-10 flex flex-col justify-end">
                <div className="bg-white/40 backdrop-blur-md border border-white/30 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 rounded-lg">
                  <span className="text-stone-700 text-[10px] uppercase tracking-[0.3em] mb-2 font-bold block">0{index + 1}</span>
                  <h3 className="text-2xl font-serif text-stone-900 tracking-tight">
                    {category.name}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
