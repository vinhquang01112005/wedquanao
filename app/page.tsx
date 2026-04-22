import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/components/home/hero';
import { CategoriesSection } from '@/components/home/categories-section';
import { FeaturedProducts } from '@/components/home/featured-products';
import { CollectionShowcase } from '@/components/home/collection-showcase';
import { BenefitsSection } from '@/components/home/benefits-section';
import { MarqueeSection } from '@/components/home/marquee-section';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <BenefitsSection />
      <FeaturedProducts />
      <CategoriesSection />
      {/* Adding a simple marquee for energy as suggested in vibes */}
      <MarqueeSection />
      <CollectionShowcase />
      
      {/* Newsletter Section */}
      <section className="py-32 px-6 md:px-12 bg-stone-900 text-white overflow-hidden text-center relative">
        {/* Subtle decorative glass circle */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-xl mx-auto space-y-8 relative z-10">
          <span className="text-[10px] uppercase tracking-[0.5em] text-stone-500 font-bold">Join the Circle</span>
          <h2 className="text-4xl md:text-6xl font-serif tracking-tighter">Stay Inspired</h2>
          <p className="text-stone-400 text-sm md:text-base font-light">
            Be the first to hear about new arrivals, limited editions, and exclusive offers.
          </p>
          <form className="flex flex-col sm:flex-row gap-0 mt-8 group active:shadow-2xl transition-shadow">
            <input 
              type="email" 
              placeholder="YOUR EMAIL" 
              className="flex-1 bg-white/10 backdrop-blur-md border border-white/20 px-6 py-5 text-xs uppercase tracking-widest focus:outline-none focus:bg-white/20 transition-all text-white placeholder:text-stone-500"
              required
            />
            <button 
              type="submit" 
              className="bg-white text-stone-900 px-12 py-5 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-stone-200 transition-colors"
            >
              Subscribe
            </button>
          </form>
          <p className="text-[10px] text-stone-500 uppercase tracking-widest mt-6">
            By subscribing, you agree to our privacy policy.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
