'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  ChevronLeft, 
  CreditCard, 
  Truck, 
  Lock,
  ArrowRight
} from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

export default function CheckoutPage() {
  const { cart, cartTotal } = useCart();
  const [step, setStep] = useState(1);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-6">
        <h1 className="text-3xl font-serif">Bag is empty</h1>
        <p className="text-neutral-500">Add some items before checking out.</p>
        <Link href="/shop">
          <Button variant="outline" className="rounded-none">Return to Shop</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-neutral-900 grid grid-cols-1 lg:grid-cols-2">
      {/* Left: Forms */}
      <div className="p-8 md:p-16 lg:p-24 space-y-12">
        <div className="flex justify-between items-center">
          <Link href="/cart" className="flex items-center text-[10px] uppercase tracking-widest text-neutral-400 hover:text-neutral-900 transition-colors">
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back to Bag
          </Link>
          <span className="text-2xl font-serif">AURA</span>
        </div>

        <div className="space-y-12 max-w-lg mx-auto lg:mx-0">
          {/* Progress */}
          <div className="flex items-center space-x-4">
            <div className={cn("text-[10px] uppercase tracking-[0.2em] font-bold", step === 1 ? "text-neutral-900" : "text-neutral-300")}>Shipping</div>
            <ArrowRight className="w-3 h-3 text-neutral-300" />
            <div className={cn("text-[10px] uppercase tracking-[0.2em] font-bold", step === 2 ? "text-neutral-900" : "text-neutral-300")}>Payment</div>
            <ArrowRight className="w-3 h-3 text-neutral-300" />
            <div className={cn("text-[10px] uppercase tracking-[0.2em] font-bold text-neutral-300")}>Review</div>
          </div>

          {step === 1 && (
            <div className="space-y-10">
              <div className="space-y-6">
                <h2 className="text-2xl font-serif">Shipping Information</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase tracking-widest font-semibold text-neutral-400">First Name</Label>
                    <Input className="rounded-none border-neutral-200 focus-visible:ring-neutral-900" placeholder="Jane" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase tracking-widest font-semibold text-neutral-400">Last Name</Label>
                    <Input className="rounded-none border-neutral-200 focus-visible:ring-neutral-900" placeholder="Doe" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase tracking-widest font-semibold text-neutral-400">Email Address</Label>
                  <Input className="rounded-none border-neutral-200 focus-visible:ring-neutral-900" placeholder="jane@example.com" />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase tracking-widest font-semibold text-neutral-400">Street Address</Label>
                  <Input className="rounded-none border-neutral-200 focus-visible:ring-neutral-900" placeholder="123 Luxury Ave" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase tracking-widest font-semibold text-neutral-400">City</Label>
                    <Input className="rounded-none border-neutral-200 focus-visible:ring-neutral-900" placeholder="Saigon" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase tracking-widest font-semibold text-neutral-400">Phone</Label>
                    <Input className="rounded-none border-neutral-200 focus-visible:ring-neutral-900" placeholder="+84 ..." />
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h2 className="text-2xl font-serif">Delivery Method</h2>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-6 border border-neutral-900 bg-neutral-50">
                    <div className="flex items-center space-x-4">
                      <Truck className="w-5 h-5" />
                      <div>
                        <p className="text-sm font-semibold">Standard Shipping</p>
                        <p className="text-xs text-neutral-500">3-5 business days</p>
                      </div>
                    </div>
                    <span className="text-sm font-medium">Free</span>
                  </div>
                  <div className="flex items-center justify-between p-6 border border-neutral-200 hover:border-neutral-400 transition-colors">
                    <div className="flex items-center space-x-4">
                      <Truck className="w-5 h-5" />
                      <div>
                        <p className="text-sm font-semibold">Express Delivery</p>
                        <p className="text-xs text-neutral-500">Next day arrival</p>
                      </div>
                    </div>
                    <span className="text-sm font-medium">$25.00</span>
                  </div>
                </div>
              </div>

              <Button 
                onClick={() => setStep(2)}
                className="w-full rounded-none bg-neutral-900 text-white h-16 uppercase tracking-[0.2em] text-xs font-semibold hover:bg-neutral-800 transition-all"
              >
                Go to Payment
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-10">
              <div className="space-y-6">
                <h2 className="text-2xl font-serif">Payment Details</h2>
                <div className="p-6 border border-neutral-100 bg-neutral-50 space-y-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <CreditCard className="w-5 h-5" />
                    <span className="text-sm font-semibold">Credit Card</span>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-2">
                       <Label className="text-[10px] uppercase tracking-widest font-semibold text-neutral-400">Card Number</Label>
                       <Input className="rounded-none border-neutral-200" placeholder="0000 0000 0000 0000" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <div className="space-y-2">
                          <Label className="text-[10px] uppercase tracking-widest font-semibold text-neutral-400">Expiry Date</Label>
                          <Input className="rounded-none border-neutral-200" placeholder="MM / YY" />
                       </div>
                       <div className="space-y-2">
                          <Label className="text-[10px] uppercase tracking-widest font-semibold text-neutral-400">CVC</Label>
                          <Input className="rounded-none border-neutral-200" placeholder="***" />
                       </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-green-50 text-green-800 text-[10px] uppercase tracking-widest font-bold">
                  <Lock className="w-3 h-3" />
                  <span>Your payment is encrypted and secure</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button 
                  variant="outline" 
                  onClick={() => setStep(1)}
                  className="flex-1 rounded-none py-6 uppercase tracking-widest text-[10px]"
                >
                  Back
                </Button>
                <Button 
                  className="flex-[2] rounded-none bg-neutral-900 text-white py-6 uppercase tracking-[0.2em] text-[10px] font-semibold"
                >
                  Pay Now — ${cartTotal}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right: Summary Sidebar */}
      <div className="bg-neutral-50 p-8 md:p-16 lg:p-24 h-full overflow-auto">
        <div className="max-w-md mx-auto space-y-12">
          <h2 className="text-2xl font-serif">Order Summary</h2>
          
          <div className="space-y-8 max-h-[500px] overflow-auto pr-4 custom-scrollbar">
            {cart.map((item) => (
              <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="flex space-x-6 items-center">
                <div className="relative w-20 h-24 bg-neutral-200 flex-shrink-0">
                  <Image 
                    src={item.images[0]} 
                    alt={item.name} 
                    fill 
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-neutral-900 text-white text-[10px] flex items-center justify-center rounded-full">
                    {item.quantity}
                  </div>
                </div>
                <div className="flex-1 space-y-1">
                  <h4 className="text-sm font-medium uppercase tracking-tighter">{item.name}</h4>
                  <p className="text-[10px] uppercase tracking-widest text-neutral-400">
                    {item.selectedSize ? `Size: ${item.selectedSize}` : ''} | Color: {item.selectedColor || 'Default'}
                  </p>
                  <p className="text-sm font-semibold pt-1">${(item.salePrice || item.price) * item.quantity}</p>
                </div>
              </div>
            ))}
          </div>

          <Separator className="bg-neutral-200" />

          <div className="space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-neutral-500 font-light">Subtotal</span>
              <span>${cartTotal}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-neutral-500 font-light">Shipping</span>
              <span className="text-neutral-400 italic">Free</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-neutral-500 font-light">Tax</span>
              <span>$0.00</span>
            </div>
            <Separator className="bg-neutral-200 pt-4" />
            <div className="flex justify-between items-end">
              <span className="text-xs uppercase tracking-[0.2em] font-bold">Total Amount</span>
              <span className="text-4xl font-serif font-medium">${cartTotal}</span>
            </div>
          </div>

          <div className="p-6 border border-dashed border-neutral-300 rounded-lg">
             <div className="flex space-x-4">
               <Input 
                className="rounded-none border-neutral-200 bg-white" 
                placeholder="PROMO CODE" 
               />
               <Button variant="outline" className="rounded-none border-neutral-900 uppercase tracking-widest text-[10px]">
                 Apply
               </Button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
