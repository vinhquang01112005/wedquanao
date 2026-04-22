'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, Heart, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { Product } from '@/lib/mock-data';
import { useCart } from '@/hooks/use-cart';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart } = useCart();

  const price = product.price;
  const salePrice = product.salePrice;

  return (
    <div 
      className={cn("group flex flex-col", className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/shop/${product.id}`} className="relative aspect-square overflow-hidden bg-stone-100 mb-4 block group-hover:shadow-2xl transition-all duration-500">
        {/* Badge */}
        {product.badge && (
          <div className="absolute top-4 left-4 z-10 bg-white/80 backdrop-blur px-2 py-1 text-[9px] uppercase tracking-tighter font-bold shadow-sm">
            {product.badge}
          </div>
        )}

        {/* Product Images */}
        <Image 
          src={product.images[0]} 
          alt={product.name} 
          fill 
          className={cn(
            "object-cover transition-all duration-1000 ease-out",
            isHovered ? "scale-110 filter brightness-90" : "scale-100"
          )}
          referrerPolicy="no-referrer"
        />

        {/* Quick Actions Overlay - Circular Glassmorphism */}
        <AnimatePresence>
          {isHovered && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="absolute inset-0 flex items-center justify-center p-4"
            >
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  addToCart(product, 1, product.sizes[0], product.colors[0]?.name);
                }}
                className="w-28 h-28 bg-white/20 backdrop-blur-md border border-white/30 rounded-full flex flex-col items-center justify-center text-stone-900 hover:bg-stone-900 hover:text-white transition-all duration-500 shadow-2xl group/hov-btn"
                title="Add to Cart"
              >
                <ShoppingBag className="w-6 h-6 mb-1 transition-transform group-hover/hov-btn:-translate-y-1" />
                <span className="text-[8px] font-bold uppercase tracking-[0.2em]">Add to Cart</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Size Selection Overlay (Desktop Only) - Frosted Glass */}
        {isHovered && product.sizes.length > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-4 left-4 right-4 bg-white/40 backdrop-blur-md border border-white/30 p-3 hidden md:block rounded-xl"
          >
            <div className="flex flex-wrap justify-center gap-1.5">
              {product.sizes.map((size) => (
                <button 
                  key={size}
                  onClick={(e) => {
                    e.preventDefault();
                    addToCart(product, 1, size, product.colors[0]?.name);
                  }}
                  className="text-[9px] w-8 h-8 rounded-full border border-white/50 bg-white/20 hover:bg-stone-900 hover:text-white transition-all flex items-center justify-center font-bold"
                >
                  {size}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </Link>

      <div className="flex flex-col space-y-1">
        <div className="flex justify-between items-start">
          <Link href={`/shop/${product.id}`} className="text-sm font-medium text-stone-800 hover:text-stone-500 transition-colors">
            {product.name}
          </Link>
          <div className="flex items-center space-x-2">
            {salePrice ? (
              <>
                <span className="text-xs text-stone-400 line-through">${price}</span>
                <span className="text-sm font-bold text-amber-700">${salePrice}</span>
              </>
            ) : (
              <span className="text-sm font-semibold text-stone-900">${price}</span>
            )}
          </div>
        </div>
        <p className="text-[10px] text-stone-400 uppercase tracking-widest font-medium">
          {product.category} / {product.subCategory}
        </p>
        
        {/* Color Dots */}
        <div className="flex items-center space-x-1 mt-2">
          {product.colors.map((color) => (
            <div 
              key={color.name}
              className="w-2.5 h-2.5 rounded-full border border-stone-200"
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
