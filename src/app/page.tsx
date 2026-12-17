import React from "react";
import Link from "next/link";
import Image from "next/image";
import { getProducts } from "@/lib/products";
import { FragranceCard } from "@/components/FragranceCard";
import { NewsletterForm } from "@/components/NewsletterForm";
import { 
  ArrowRight, 
  ShieldCheck, 
  Award, 
  HeartHandshake, 
  Star,
  Quote
} from "lucide-react";

export const revalidate = 60;

export default async function Home() {
  const products = await getProducts();

  // Curated featured products: Marj, Qaswa, Al-Munir
  const featuredNames = ["Marj", "Qaswa", "Al-Munir"];
  const normalize = (str: string) => str.toLowerCase().replace(/[^a-z0-9]/g, "");
  const featuredProducts = featuredNames
    .map((name) => products.find((p) => normalize(p.name) === normalize(name)))
    .filter((p): p is (typeof products)[0] => Boolean(p));

  const bestSellers = products
    .filter((p) => !featuredNames.some((fn) => normalize(fn) === normalize(p.name)))
    .slice(0, 4);

  // Real store fragrance families matching DB categories
  const categories = [
    {
      name: "Oriental",
      edition: "NO. 01",
      title: "Oriental & Oud",
      tagline: "Rich Oud, Amber & Warm Spices",
      badge: "Signature",
    },
    {
      name: "Floral",
      edition: "NO. 02",
      title: "Floral Scents",
      tagline: "Taif Rose, Jasmine & Saffron",
      badge: "Floral",
    },
    {
      name: "Woody",
      edition: "NO. 03",
      title: "Woody & Warm",
      tagline: "Cedarwood, Leather & Sandalwood",
      badge: "Classic",
    },
    {
      name: "Fresh",
      edition: "NO. 04",
      title: "Fresh & Citrus",
      tagline: "Crisp Bergamot & Cool Breeze",
      badge: "Everyday",
    },
  ];

  const testimonials = [
    {
      name: "Mohammad Harris",
      city: "Islamabad",
      role: "Verified Customer",
      comment: "Shams Un Naeemi is fantastic. The scent is very smooth and easily lasts 10+ hours on my clothes. Got many compliments at a family event.",
      rating: 5,
      fragrance: "Shams Un Naeemi"
    },
    {
      name: "Zainab Bibi",
      city: "Lahore",
      role: "Verified Customer",
      comment: "Qaswa is such a clean, noble, and pleasant fragrance. Perfect for everyday wear. The packaging was exceptionally neat, dignified, and safe.",
      rating: 5,
      fragrance: "Qaswa"
    },
    {
      name: "Dr. Farhan",
      city: "Karachi",
      role: "Verified Customer",
      comment: "Oud Un Naeemi is comparable to niche fragrances costing three times more. Very rich, long-lasting drydown, and superb projection.",
      rating: 5,
      fragrance: "Oud Un Naeemi"
    }
  ];

  return (
    <div className="space-y-12 sm:space-y-16 md:space-y-20 pb-12 w-full">
      
      {/* =========================================================================
          SECTION 1: HERO (EDITORIAL BRAND SHOWCASE)
          ========================================================================= */}
      <section className="relative overflow-hidden rounded-3xl glass-panel border border-white/60 p-6 sm:p-10 md:p-14 lg:p-16 shadow-xl bg-gradient-to-br from-amber-50/50 via-white/40 to-[#faf7f2]/60">
        
        {/* Ambient atmospheric glows */}
        <div className="absolute -top-32 -left-32 w-80 h-80 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-[#b88e38]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center relative z-10">
          
          {/* Left Column: Brand Story & Call to Action */}
          <div className="md:col-span-7 text-left space-y-4 sm:space-y-6">
            
            <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-[#b88e38]/25 text-[#8c671d] text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase">
              Handcrafted Perfumes • Made in Karachi
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight font-serif text-stone-850 leading-[1.18]">
                Luxury Fragrances, <br />
                <span className="gold-gradient-text">Made to Last</span>
              </h1>
              
              <div className="pt-1">
                <p className="text-base sm:text-xl font-bold italic text-[#8c671d] font-serif border-l-2 border-[#b88e38]/40 pl-3">
                  "Naeemi Naam Hai Mohabbat Ka"
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal max-w-xl">
              Blended with pure imported oils and authentic agarwood. Made with a high oil concentration (25% to 35%) so the fragrance stays noticeable on your clothes for 12+ hours.
            </p>

            <div className="pt-2 flex flex-wrap gap-3 sm:gap-4 items-center">
              <Link 
                href="/shop" 
                className="px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl gold-btn font-semibold text-xs text-white flex items-center gap-2 shadow-md hover:scale-102 active:scale-98 transition-all cursor-pointer"
              >
                <span>Shop Fragrances</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/about"
                className="px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl border border-stone-300/80 bg-white/70 backdrop-blur-md text-stone-700 font-semibold text-xs hover:bg-white hover:text-stone-900 transition-all"
              >
                About Us
              </Link>
            </div>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-4 border-t border-stone-200/60 max-w-md">
              <div>
                <span className="block font-serif font-black text-stone-800 text-sm sm:text-base">100%</span>
                <span className="text-[10px] text-stone-500 uppercase tracking-wider">Pure Oils</span>
              </div>
              <div>
                <span className="block font-serif font-black text-stone-800 text-sm sm:text-base">12-16 Hrs</span>
                <span className="text-[10px] text-stone-500 uppercase tracking-wider">Longevity</span>
              </div>
              <div>
                <span className="block font-serif font-black text-stone-800 text-sm sm:text-base">Free Delivery</span>
                <span className="text-[10px] text-stone-500 uppercase tracking-wider">Above Rs. 6,000</span>
              </div>
            </div>

          </div>

          {/* Right Column: Proportional, Responsive Flacon Spotlight */}
          <div className="md:col-span-5 flex items-center justify-center relative">
            <div className="relative w-full max-w-[280px] sm:max-w-[320px] aspect-[4/5] rounded-3xl overflow-hidden p-4 flex items-center justify-center">
              
              {/* Radial warm lighting backdrop */}
              <div className="absolute inset-0 bg-gradient-to-b from-amber-100/60 via-amber-50/40 to-transparent rounded-3xl -z-10" />
              <div className="absolute w-52 h-52 sm:w-64 sm:h-64 rounded-full bg-amber-400/20 blur-2xl -z-10 pointer-events-none" />
              
              {/* Flacon Image */}
              <div className="relative w-full h-full">
                <Image
                  src="/heroimg.webp"
                  alt="Naeemi Fragrance Bottle"
                  fill
                  priority
                  sizes="(max-width: 768px) 280px, 320px"
                  className="object-contain drop-shadow-[0_20px_35px_rgba(180,135,30,0.35)] transition-transform duration-500 hover:scale-105"
                />
              </div>

            </div>
          </div>

        </div>

      </section>

      {/* =========================================================================
          SECTION 2: FRAGRANCE CATEGORIES
          ========================================================================= */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-stone-200/70 pb-3">
          <div className="space-y-0.5 text-left">
            <span className="text-[10px] tracking-[0.25em] uppercase font-semibold text-[#8c671d] block">
              Find Your Scent
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-stone-850 tracking-tight font-serif">
              Shop by Category
            </h2>
          </div>
          <Link 
            href="/shop" 
            className="text-xs font-semibold text-[#8c671d] hover:text-stone-900 flex items-center gap-1 transition-colors self-start sm:self-auto"
          >
            <span>All Categories</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 4 Clean Category Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href={`/shop?category=${encodeURIComponent(cat.name)}`}
              className="group relative overflow-hidden p-3.5 sm:p-5 rounded-2xl bg-white border border-[#b88e38]/20 hover:border-[#b88e38]/70 transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-md hover:-translate-y-0.5 text-left"
            >
              {/* Subtle top gold accent sheen */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#b88e38]/30 to-transparent group-hover:via-[#b88e38] transition-all duration-300" />

              <div className="space-y-3 relative z-10">
                <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                  <span className="font-serif text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#8c671d] uppercase">
                    {cat.edition}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-stone-400 group-hover:text-[#8c671d] group-hover:translate-x-1 transition-all duration-300" />
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] uppercase tracking-[0.18em] font-semibold text-[#8c671d] block">
                    {cat.badge}
                  </span>
                  
                  <h3 className="font-serif font-bold text-sm sm:text-base text-stone-850 group-hover:text-[#8c671d] transition-colors leading-snug">
                    {cat.title}
                  </h3>
                  
                  <p className="text-[10.5px] sm:text-[11px] text-stone-500 leading-relaxed font-light line-clamp-2">
                    {cat.tagline}
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="pt-2.5 mt-2.5 border-t border-stone-100 flex items-center justify-between text-[10px] sm:text-[11px] text-[#8c671d] font-semibold group-hover:text-stone-900 transition-colors relative z-10">
                <span>View Products</span>
                <span className="text-xs group-hover:translate-x-1 transition-transform">&rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: FEATURED PERFUMES (MARJ, QASWA, AL-MUNIR)
          ========================================================================= */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-stone-200/70 pb-3">
          <div className="space-y-0.5 text-left">
            <span className="text-[10px] tracking-[0.25em] uppercase font-semibold text-[#8c671d] block">
              Handpicked Favorites
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-stone-850 tracking-tight font-serif">
              Featured Fragrances
            </h2>
          </div>
          <Link 
            href="/shop" 
            className="text-xs font-semibold text-[#8c671d] hover:text-stone-900 flex items-center gap-1 transition-colors self-start sm:self-auto"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Featured Fragrances Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {featuredProducts.map((product) => (
            <FragranceCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: WHY CHOOSE NAEEMI FRAGRANCE
          ========================================================================= */}
      <section className="p-6 sm:p-8 md:p-10 rounded-3xl glass-panel bg-stone-50/40 border border-white/60 space-y-6">
        <div className="text-center max-w-lg mx-auto space-y-1.5">
          <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#8c671d] font-serif">
            Our Quality Promise
          </span>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-stone-850 font-serif">
            Why People Love Naeemi Fragrance
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 leading-relaxed font-light">
            Handcrafted under the guidance of Ustad Yousuf with honest ingredients and traditional care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 text-left">
          
          <div className="bg-white/80 border border-stone-200/60 p-5 rounded-2xl space-y-2.5 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-[#8c671d] flex items-center justify-center border border-[#b88e38]/20">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-stone-850 text-sm sm:text-base">
              Lasts 12+ Hours
            </h3>
            <p className="text-xs text-stone-500 leading-relaxed font-light">
              High concentration perfume oils ensure the scent stays on your clothes and skin from morning until evening.
            </p>
          </div>

          <div className="bg-white/80 border border-stone-200/60 p-5 rounded-2xl space-y-2.5 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-[#8c671d] flex items-center justify-center border border-[#b88e38]/20">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-stone-850 text-sm sm:text-base">
              100% Pure Perfume Oils
            </h3>
            <p className="text-xs text-stone-500 leading-relaxed font-light">
              No sharp chemical or alcohol sting. Only smooth, skin-friendly perfume oils and authentic agarwood blends.
            </p>
          </div>

          <div className="bg-white/80 border border-stone-200/60 p-5 rounded-2xl space-y-2.5 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-[#8c671d] flex items-center justify-center border border-[#b88e38]/20">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-stone-850 text-sm sm:text-base">
              "Naeemi Naam Hai Mohabbat Ka"
            </h3>
            <p className="text-xs text-stone-500 leading-relaxed font-light">
              With the spiritual blessings of Mufti Muhammad Jan Naeemi. Every bottle is carefully checked and packed with love.
            </p>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 5: BEST SELLERS
          ========================================================================= */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-stone-200/70 pb-3">
          <div className="space-y-0.5 text-left">
            <span className="text-[10px] tracking-[0.25em] uppercase font-semibold text-[#8c671d] block">
              Customer Favorites
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-stone-850 tracking-tight font-serif">
              Best Sellers
            </h2>
          </div>
          <Link 
            href="/shop" 
            className="text-xs font-semibold text-[#8c671d] hover:text-stone-900 flex items-center gap-1 transition-colors self-start sm:self-auto"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Best Sellers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {bestSellers.map((product) => (
            <FragranceCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: CUSTOMER REVIEWS
          ========================================================================= */}
      <section className="space-y-4">
        <div className="text-center max-w-md mx-auto space-y-1">
          <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#8c671d]">
            Customer Reviews
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-stone-850 tracking-tight font-serif">
            What Our Customers Say
          </h2>
          <p className="text-xs text-stone-500 font-light">Real feedback from fragrance lovers across Pakistan</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {testimonials.map((test, index) => (
            <div key={index} className="bg-white/80 border border-stone-200/70 p-5 sm:p-6 rounded-2xl space-y-3 relative shadow-xs flex flex-col justify-between text-left">
              <Quote className="w-8 h-8 text-[#b88e38]/15 absolute right-4 top-4" />
              
              <div className="space-y-2">
                <div className="flex items-center gap-1 text-[#8c671d]">
                  {Array.from({ length: test.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#b88e38] text-[#b88e38]" />
                  ))}
                </div>

                <p className="text-xs text-stone-600 italic leading-relaxed font-light">
                  "{test.comment}"
                </p>
              </div>

              <div className="border-t border-stone-100 pt-3 flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold text-stone-850 text-xs">{test.name}</p>
                  <p className="text-[10px] text-stone-400">{test.city} • {test.role}</p>
                </div>
                <span className="text-[10px] font-semibold text-[#8c671d] bg-[#faf8f5] px-2 py-0.5 rounded border border-[#b88e38]/20">
                  {test.fragrance}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: NEWSLETTER
          ========================================================================= */}
      <section className="relative rounded-3xl glass-panel border border-[#b88e38]/25 p-6 sm:p-10 text-center space-y-4 overflow-hidden bg-gradient-to-r from-amber-50/40 via-white to-amber-50/30">
        
        <div className="max-w-xl mx-auto space-y-3 relative z-10">
          <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#8c671d] font-serif">
            Stay Updated
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-850 font-serif">
            Get Updates on New Fragrances
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-light max-w-md mx-auto">
            Subscribe to get notified about new perfume releases, special discounts, and restocked favorites.
          </p>

          <NewsletterForm />
        </div>
      </section>

    </div>
  );
}
