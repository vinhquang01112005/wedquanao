'use client';

import React from 'react';
import { MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

export function QuickChat() {
  return (
    <motion.div 
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring' }}
      className="fixed bottom-8 right-8 z-[100]"
    >
      <button className="w-14 h-14 bg-white/60 backdrop-blur-xl border border-white/40 rounded-full shadow-2xl flex items-center justify-center text-stone-800 hover:scale-110 transition-transform active:scale-95 group relative">
        <MessageSquare className="w-6 h-6" />
        <span className="absolute -top-12 right-0 bg-stone-900 text-white text-[10px] px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap uppercase tracking-widest font-bold">
          Style Assistance
        </span>
      </button>
    </motion.div>
  );
}
