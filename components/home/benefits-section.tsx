'use client';

import React from 'react';
import { Truck, RotateCcw, ShieldCheck, CreditCard } from 'lucide-react';

const BENEFITS = [
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'On all orders over $150. Fast global delivery.'
  },
  {
    icon: RotateCcw,
    title: 'Easy Returns',
    description: '30-day hassle-free return and exchange policy.'
  },
  {
    icon: ShieldCheck,
    title: 'Premium Quality',
    description: 'Sustainably sourced fabrics and superior craftsmanship.'
  },
  {
    icon: CreditCard,
    title: 'Secure Payment',
    description: 'Multiple secure payment options for peace of mind.'
  }
];

export function BenefitsSection() {
  return (
    <section className="bg-stone-50 border-t border-b border-stone-100 py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
        {BENEFITS.map((benefit) => (
          <div key={benefit.title} className="flex flex-col space-y-2">
            <p className="text-[10px] font-bold uppercase tracking-widest text-stone-900 border-l-2 border-stone-900 pl-4">
              {benefit.title}
            </p>
            <p className="text-[9px] text-stone-400 pl-5 leading-relaxed">
              {benefit.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
