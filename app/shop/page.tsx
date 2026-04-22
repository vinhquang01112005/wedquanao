'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { ProductCard } from '@/components/shop/product-card';
import { PRODUCTS, CATEGORIES } from '@/lib/mock-data';
import { 
  SlidersHorizontal, 
  ChevronDown, 
  LayoutGrid,
  Grid3X3
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const initialFilter = searchParams.get('filter') || null;

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState('Newest');
  const [viewMode, setViewMode] = useState<'grid' | 'large'>('grid');

  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    if (initialFilter === 'new') {
      result = result.filter(p => p.badge === 'New');
    } else if (initialFilter === 'sale') {
      result = result.filter(p => p.salePrice !== undefined);
    }

    // Sort
    switch (sortBy) {
      case 'Price: Low to High':
        result.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price));
        break;
      case 'Price: High to Low':
        result.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price));
        break;
      case 'Best Sellers':
        result = result.filter(p => p.badge === 'Best Seller').concat(result.filter(p => p.badge !== 'Best Seller'));
        break;
      default: // Newest
        break;
    }

    return result;
  }, [selectedCategory, sortBy, initialFilter]);

  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      
      <section className="pt-32 pb-4 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col space-y-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-neutral-400">
              <Link href="/">Home</Link>
              <span>/</span>
              <span className="text-neutral-900">Shop</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif tracking-tight">
              {selectedCategory === 'All' ? 'Our Collection' : `${selectedCategory}`}
            </h1>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between border-y py-4 space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <Sheet>
                <SheetTrigger render={
                  <Button variant="outline" className="rounded-none border-neutral-200 uppercase tracking-widest text-[10px] h-10 px-6">
                    <SlidersHorizontal className="w-3.5 h-3.5 mr-2" />
                    Filter
                  </Button>
                } />
                <SheetContent side="left" className="w-full sm:max-w-sm px-0">
                  <SheetHeader className="p-6 border-b">
                    <SheetTitle className="font-serif text-2xl">Refine By</SheetTitle>
                  </SheetHeader>
                  <div className="p-6 space-y-8">
                    <div className="space-y-4">
                      <h4 className="text-xs uppercase tracking-widest font-semibold">Category</h4>
                      <div className="flex flex-wrap gap-2">
                        {['All', ...CATEGORIES.map(c => c.name)].map((cat) => (
                          <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={cn(
                              "px-4 py-2 border text-xs uppercase tracking-tighter transition-all",
                              selectedCategory === cat ? "bg-neutral-900 text-white border-neutral-900" : "hover:border-neutral-900"
                            )}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>
                    <Separator />
                  </div>
                </SheetContent>
              </Sheet>

              <div className="hidden lg:flex items-center space-x-2">
                {['All', ...CATEGORIES.map(c => c.name)].map(catName => (
                  <button 
                    key={catName}
                    onClick={() => setSelectedCategory(catName)}
                    className={cn(
                      "text-[10px] tracking-widest uppercase font-medium px-4 py-2 transition-colors",
                      selectedCategory === catName ? "bg-neutral-100" : "text-neutral-400 hover:text-neutral-900"
                    )}
                  >
                    {catName}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between md:justify-end space-x-6">
              <div className="flex items-center space-x-4 mr-6 border-r pr-6 hidden sm:flex">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={cn("p-1", viewMode === 'grid' ? "text-neutral-900" : "text-neutral-300")}
                >
                  <Grid3X3 className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => setViewMode('large')}
                  className={cn("p-1", viewMode === 'large' ? "text-neutral-900" : "text-neutral-300")}
                >
                  <LayoutGrid className="w-5 h-5" />
                </button>
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger render={
                  <button className="flex items-center space-x-2 text-[10px] uppercase tracking-[0.2em] font-semibold hover:text-neutral-500 transition-colors">
                    <span>Sort By: {sortBy}</span>
                    <ChevronDown className="w-3 h-3" />
                  </button>
                } />
                <DropdownMenuContent align="end" className="rounded-none w-48 font-sans">
                  {['Newest', 'Best Sellers', 'Price: Low to High', 'Price: High to Low'].map((option) => (
                    <DropdownMenuItem 
                      key={option} 
                      onClick={() => setSortBy(option)}
                      className="text-xs uppercase tracking-widest p-3 cursor-pointer hover:bg-neutral-50"
                    >
                      {option}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              
              <span className="text-[10px] text-neutral-400 uppercase tracking-widest hidden lg:block">
                {filteredProducts.length} Results
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="flex-1 py-12 px-6 md:px-12 max-w-7xl mx-auto w-full">
        {filteredProducts.length > 0 ? (
          <div className={cn(
            "grid gap-x-8 gap-y-16",
            viewMode === 'grid' ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-1 sm:grid-cols-2"
          )}>
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                className={viewMode === 'large' ? "aspect-square h-auto" : ""}
              />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <h3 className="text-xl font-medium mb-4">No products found</h3>
            <Button 
              variant="outline" 
              className="rounded-none border-neutral-900 border-2"
              onClick={() => { setSelectedCategory('All'); setSortBy('Newest'); }}
            >
              Reset All Filters
            </Button>
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-neutral-200 border-t-neutral-900 rounded-full animate-spin" />
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}
