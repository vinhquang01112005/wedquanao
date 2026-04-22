'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { 
  Heart, 
  ShoppingBag, 
  ChevronRight, 
  ShieldCheck, 
  Truck, 
  RotateCcw,
  Star,
  Plus,
  Minus
} from 'lucide-react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { ProductCard } from '@/components/shop/product-card';
import { PRODUCTS, REVIEWS, Product } from '@/lib/mock-data';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (id) {
      const found = PRODUCTS.find(p => p.id === id);
      if (found) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setProduct(found);
        setSelectedSize(found.sizes[0]);
        setSelectedColor(found.colors[0]?.name);
      }
    }
  }, [id]);

  if (!product) return null;

  const relatedProducts = PRODUCTS
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize) {
      // Could show toast error
      return;
    }
    addToCart(product, quantity, selectedSize, selectedColor);
  };

  return (
    <main className="min-h-screen">
      <Header />
      
      <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        {/* Breadcrumbs */}
        <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-neutral-400 mb-12">
          <button onClick={() => router.push('/')}>Home</button>
          <span>/</span>
          <button onClick={() => router.push('/shop')}>Shop</button>
          <span>/</span>
          <span className="text-neutral-900">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left: Gallery */}
          <div className="lg:col-span-1 flex flex-row lg:flex-col space-x-4 lg:space-x-0 lg:space-y-4 mb-4 lg:mb-0 order-2 lg:order-1">
            {product.images.map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveImage(idx)}
                className={cn(
                  "relative w-20 h-24 bg-neutral-100 flex-shrink-0 border-2 transition-all",
                  activeImage === idx ? "border-neutral-900" : "border-transparent"
                )}
              >
                <Image 
                  src={img} 
                  alt={`${product.name} ${idx}`} 
                  fill 
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </button>
            ))}
          </div>

          <div className="lg:col-span-6 relative aspect-[3/4] bg-neutral-100 order-1 lg:order-2">
            <Image 
              src={product.images[activeImage]} 
              alt={product.name} 
              fill 
              priority
              className="object-cover"
              referrerPolicy="no-referrer"
            />
            {product.badge && (
              <Badge className="absolute top-6 left-6 rounded-none uppercase tracking-widest text-[10px] bg-neutral-900 px-4 py-1.5">
                {product.badge}
              </Badge>
            )}
          </div>

          {/* Right: Info */}
          <div className="lg:col-span-5 space-y-10 order-3">
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-[0.3em] text-neutral-400 font-semibold">{product.subCategory}</span>
              <h1 className="text-4xl md:text-5xl font-serif tracking-tight">{product.name}</h1>
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-4">
                  {product.salePrice ? (
                    <>
                      <span className="text-lg text-neutral-400 line-through">${product.price}</span>
                      <span className="text-2xl font-serif text-red-700">${product.salePrice}</span>
                    </>
                  ) : (
                    <span className="text-2xl font-serif">${product.price}</span>
                  )}
                </div>
                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-3.5 h-3.5 fill-neutral-900" />
                  ))}
                  <span className="text-[10px] uppercase tracking-widest text-neutral-400 ml-2">12 Reviews</span>
                </div>
              </div>
            </div>

            <p className="text-neutral-500 font-light leading-relaxed">
              {product.description}
            </p>

            <Separator className="bg-neutral-100" />

            {/* Selection */}
            <div className="space-y-8">
              {/* Color */}
              <div className="space-y-4">
                <div className="flex justify-between items-center text-[10px] uppercase tracking-widest font-semibold">
                  <span>Color: {selectedColor}</span>
                </div>
                <div className="flex space-x-3">
                  {product.colors.map((color) => (
                    <button 
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={cn(
                        "w-8 h-8 rounded-full border-2 p-0.5 transition-all relative group",
                        selectedColor === color.name ? "border-neutral-900" : "border-transparent"
                      )}
                      title={color.name}
                    >
                      <div className="w-full h-full rounded-full border shadow-inner" style={{ backgroundColor: color.hex }} />
                      <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[8px] opacity-0 group-hover:opacity-100 transition-opacity uppercase whitespace-nowrap bg-black text-white px-2 py-1">
                        {color.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div className="space-y-4">
                <div className="flex justify-between items-center text-[10px] uppercase tracking-widest font-semibold">
                  <span>Select Size: {selectedSize}</span>
                  <button className="text-neutral-400 underline underline-offset-4 hover:text-neutral-900 transition-colors">Size Guide</button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map((size) => (
                    <button 
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        "w-14 h-14 border text-xs uppercase transition-all flex items-center justify-center",
                        selectedSize === size ? "bg-neutral-900 text-white border-neutral-900" : "hover:border-neutral-900"
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="space-y-4">
                 <span className="text-[10px] uppercase tracking-widest font-semibold block">Quantity</span>
                 <div className="flex items-center border border-neutral-200 w-fit">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-12 h-12 flex items-center justify-center hover:bg-neutral-50 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center text-sm">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-12 h-12 flex items-center justify-center hover:bg-neutral-50 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                 </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                onClick={handleAddToCart}
                className="flex-1 rounded-none bg-neutral-900 text-white py-8 uppercase tracking-[0.2em] text-xs font-semibold hover:bg-neutral-800 transition-all flex items-center justify-center space-x-3"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Bag</span>
              </Button>
              <Button 
                variant="outline" 
                className="rounded-none border-neutral-200 py-8 px-8 uppercase tracking-widest hover:border-neutral-900 transition-all"
              >
                <Heart className="w-5 h-5" />
              </Button>
            </div>

            {/* Accordion Info */}
            <Accordion className="w-full border-t border-neutral-100">
              <AccordionItem value="details" className="border-b-neutral-100">
                <AccordionTrigger className="text-xs uppercase tracking-widest font-semibold hover:no-underline">Details</AccordionTrigger>
                <AccordionContent>
                  <ul className="list-disc list-inside space-y-2 text-sm text-neutral-500 font-light">
                    {product.details.map((detail, idx) => (
                      <li key={idx}>{detail}</li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="material" className="border-b-neutral-100">
                <AccordionTrigger className="text-xs uppercase tracking-widest font-semibold hover:no-underline">Material & Care</AccordionTrigger>
                <AccordionContent className="space-y-4">
                  <div className="space-y-1">
                    <p className="text-xs font-medium uppercase text-neutral-400 tracking-tighter">Material</p>
                    <p className="text-sm text-neutral-500">{product.material}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-medium uppercase text-neutral-400 tracking-tighter">Care Instructions</p>
                    <ul className="text-sm text-neutral-500 list-disc list-inside">
                      {product.care.map((item, idx) => <li key={idx}>{item}</li>)}
                    </ul>
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="shipping" className="border-b-neutral-100">
                <AccordionTrigger className="text-xs uppercase tracking-widest font-semibold hover:no-underline">Shipping & Returns</AccordionTrigger>
                <AccordionContent className="space-y-3">
                  <p className="text-sm text-neutral-500 font-light">Free express shipping on orders over $150. Global delivery in 3-5 business days.</p>
                  <p className="text-sm text-neutral-500 font-light">Free returns within 30 days of purchase. Simply print your return label and drop off at any authorized center.</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            {/* Quick Benefits */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="flex flex-col items-center text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-neutral-50 flex items-center justify-center text-neutral-400">
                  <Truck className="w-4 h-4" />
                </div>
                <span className="text-[9px] uppercase tracking-widest font-medium">Free Ship</span>
              </div>
              <div className="flex flex-col items-center text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-neutral-50 flex items-center justify-center text-neutral-400">
                  <RotateCcw className="w-4 h-4" />
                </div>
                <span className="text-[9px] uppercase tracking-widest font-medium">30D Return</span>
              </div>
              <div className="flex flex-col items-center text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-neutral-50 flex items-center justify-center text-neutral-400">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span className="text-[9px] uppercase tracking-widest font-medium">Quality Guarante</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Tabs (Reviews/Description) */}
        <div className="mt-32">
          <Tabs defaultValue="reviews" className="w-full">
            <div className="flex justify-center border-b border-neutral-100 mb-12">
              <TabsList className="bg-transparent h-auto space-x-12">
                <TabsTrigger value="reviews" className="rounded-none border-b-2 border-transparent data-[state=active]:border-neutral-900 data-[state=active]:bg-transparent pb-4 text-xs uppercase tracking-[0.3em] font-semibold">
                  Customer Reviews (12)
                </TabsTrigger>
                <TabsTrigger value="related" className="rounded-none border-b-2 border-transparent data-[state=active]:border-neutral-900 data-[state=active]:bg-transparent pb-4 text-xs uppercase tracking-[0.3em] font-semibold">
                  You May Also Like
                </TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="reviews" className="focus-visible:ring-0">
               <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                  <div className="lg:col-span-4 space-y-8">
                    <div className="bg-neutral-50 p-8 text-center space-y-4">
                      <h4 className="text-4xl font-serif">4.9</h4>
                      <div className="flex justify-center items-center space-x-1">
                        {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-neutral-900" />)}
                      </div>
                      <p className="text-xs uppercase tracking-widest text-neutral-400 font-semibold">Based on 12 reviews</p>
                      <Button className="w-full rounded-none uppercase tracking-widest text-[10px] h-12 bg-neutral-900 mt-4">Write a Review</Button>
                    </div>
                  </div>
                  <div className="lg:col-span-8 space-y-12">
                    {REVIEWS.map((review) => (
                      <div key={review.id} className="space-y-4">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center space-x-4">
                            <span className="text-xs font-semibold uppercase tracking-widest">{review.user}</span>
                            <div className="flex items-center space-x-1">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={cn(
                                    "w-3 h-3", 
                                    i < review.rating ? "fill-neutral-900" : "text-neutral-200"
                                  )} 
                                />
                              ))}
                            </div>
                          </div>
                          <span className="text-[10px] text-neutral-400 uppercase tracking-widest font-medium dark:text-neutral-500">
                             {new Date(review.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          </span>
                        </div>
                        <p className="text-sm text-neutral-600 font-light leading-relaxed">&quot;{review.comment}&quot;</p>
                        <Separator className="bg-neutral-50 pt-8" />
                      </div>
                    ))}
                  </div>
               </div>
            </TabsContent>

            <TabsContent value="related" className="focus-visible:ring-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <Footer />
    </main>
  );
}
