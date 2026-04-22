'use client';

import React from 'react';
import { motion } from 'motion/react';

const ITEMS = [
  'FREE INTERNATIONAL SHIPPING ON ORDERS OVER $150',
  '30-DAY FREE RETURNS & EXCHANGES',
  'ESTABLISHED 2024 — AURA FASHION',
  'SUSTAINABLY SOURCED MATERIALS',
  'HANDCRAFTED PREMIUM QUALITY',
];

export function MarqueeSection() {
  return (
    <div className="bg-stone-100 py-8 border-y border-stone-200 overflow-hidden whitespace-nowrap flex">
      <motion.div 
        animate={{ x: [0, -1000] }}
        transition={{ 
          duration: 40, 
          repeat: Infinity, 
          ease: "linear" 
        }}
        className="flex shrink-0 items-center space-x-12 px-6"
      >
        {Array(4).fill(ITEMS).flat().map((item, i) => (
          <div key={i} className="flex items-center space-x-12">
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.4em] text-stone-500">
              {item}
            </span>
            <div className="w-1.5 h-1.5 rounded-full bg-stone-300" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
