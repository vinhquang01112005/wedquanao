'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { X, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';

export default function CartPage() {
  const { cart, cartTotal, removeFromCart, updateQuantity } = useCart();

  return (
    <main className="min-h-screen">
      <Header />
      
      <section className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-serif tracking-tight mb-16 text-center">Your Bag</h1>

        {cart.length === 0 ? (
          <div className="py-24 flex flex-col items-center justify-center text-center space-y-8">
            <div className="w-24 h-24 rounded-full bg-neutral-50 flex items-center justify-center text-neutral-300">
              <ShoppingBag className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-serif">Your bag is empty</h2>
              <p className="text-neutral-500 font-light max-w-sm">Looks like you haven&apos;t added anything to your cart yet. Discover our new arrivals.</p>
            </div>
            <Link href="/shop">
              <Button className="rounded-none bg-neutral-900 text-white px-12 py-7 uppercase tracking-[0.2em] text-xs font-semibold">
                Start Shopping
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* List */}
            <div className="lg:col-span-8 space-y-12">
              <div className="hidden lg:grid grid-cols-6 text-[10px] uppercase tracking-widest font-semibold text-neutral-400 pb-4 border-b">
                <div className="col-span-3">Product</div>
                <div className="text-center">Quantity</div>
                <div className="text-right">Price</div>
                <div className="text-right">Total</div>
              </div>

              <div className="space-y-12">
                {cart.map((item) => (
                  <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="grid grid-cols-1 lg:grid-cols-6 items-center gap-6">
                    <div className="lg:col-span-3 flex space-x-6">
                      <div className="relative w-24 h-32 bg-neutral-100 flex-shrink-0">
                        <Image 
                          src={item.images[0]} 
                          alt={item.name} 
                          fill 
                          className="object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex flex-col justify-center space-y-2">
                        <h3 className="text-sm font-medium uppercase tracking-tight">{item.name}</h3>
                        <p className="text-[10px] uppercase tracking-widest text-neutral-400">
                          {item.selectedSize && `Size: ${item.selectedSize}`} 
                          {item.selectedColor && ` | Color: ${item.selectedColor}`}
                        </p>
                        <button 
                          onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)}
                          className="text-[10px] uppercase tracking-widest text-neutral-400 hover:text-red-600 transition-colors underline underline-offset-4 text-left w-fit"
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-center space-x-4 border border-neutral-100 w-fit mx-auto lg:mx-0">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1, item.selectedSize, item.selectedColor)}
                        className="p-2 hover:bg-neutral-50 transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs px-2">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1, item.selectedSize, item.selectedColor)}
                        className="p-2 hover:bg-neutral-50 transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="text-right hidden lg:block">
                      <span className="text-sm">${item.salePrice || item.price}</span>
                    </div>

                    <div className="text-right lg:block flex justify-between lg:justify-end items-center">
                      <span className="lg:hidden text-[10px] uppercase tracking-widest text-neutral-400">Total:</span>
                      <span className="text-sm font-semibold">${(item.salePrice || item.price) * item.quantity}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="lg:col-span-4">
              <div className="bg-neutral-50 p-8 space-y-8 sticky top-32">
                <h2 className="text-xl font-serif">Order Summary</h2>
                
                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-neutral-500 font-light">Subtotal</span>
                    <span>${cartTotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-neutral-500 font-light">Shipping</span>
                    <span className="text-neutral-400 italic">Calculated at checkout</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-neutral-500 font-light">Tax</span>
                    <span className="text-neutral-400 italic">Calculated at checkout</span>
                  </div>
                  <Separator className="bg-neutral-200" />
                  <div className="flex justify-between items-end pt-2">
                    <span className="text-sm uppercase tracking-widest font-semibold">Total</span>
                    <span className="text-2xl font-serif">${cartTotal}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <Link href="/checkout">
                    <Button className="w-full rounded-none bg-neutral-900 text-white h-16 uppercase tracking-[0.2em] text-xs font-semibold hover:bg-neutral-800 transition-all flex items-center justify-center space-x-3">
                      <span>Checkout Now</span>
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                  <Link href="/shop" className="block text-center text-[10px] uppercase tracking-widest text-neutral-400 hover:text-neutral-900 transition-colors">
                    Continue Shopping
                  </Link>
                </div>

                <div className="pt-8 border-t border-neutral-200">
                   <p className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold mb-4 text-center">Secure Payment Methods</p>
                   <div className="flex justify-center flex-wrap gap-4 opacity-50 grayscale hover:grayscale-0 transition-all">
                      {/* Placeholders for payment icons */}
                      <div className="w-10 h-6 bg-neutral-200 rounded" />
                      <div className="w-10 h-6 bg-neutral-200 rounded" />
                      <div className="w-10 h-6 bg-neutral-200 rounded" />
                      <div className="w-10 h-6 bg-neutral-200 rounded" />
                   </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
