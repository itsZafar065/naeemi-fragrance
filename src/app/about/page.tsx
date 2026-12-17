import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Award, ShieldCheck, HeartHandshake, ArrowRight, User, BookOpen, Quote, Crown } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-16 text-[#1c1917] animate-fadeIn">
      
      {/* 1. HERO SECTION: Spiritual Leader & Legacy */}
      <section className="relative overflow-hidden rounded-3xl border border-[#b88e38]/30 bg-gradient-to-b from-white via-[#faf8f5] to-[#f5efe6] p-8 sm:p-12 lg:p-14 shadow-xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[radial-gradient(ellipse_at_top_right,rgba(184,142,56,0.15)_0%,transparent_70%)] pointer-events-none" />

        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#b88e38]/30 text-[#8c671d] text-[10px] font-bold tracking-[0.25em] uppercase font-royal shadow-xs">
            <Crown className="w-3.5 h-3.5 text-[#b88e38]" />
            Ruhani-Rehnumai & Spiritual Blessing
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Side: Arched Royal Frame for Murshid Photo */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group w-full max-w-[280px] aspect-[4/5] rounded-[44px] overflow-hidden p-2 bg-gradient-to-br from-[#b88e38]/30 to-white shadow-xl border border-[#b88e38]/30">
              <div className="w-full h-full rounded-[38px] overflow-hidden relative bg-[#faf8f5] flex items-center justify-center border border-[#b88e38]/20">
                <Image
                  src="/mufti-jan.webp"
                  alt="Mufti Muhammad Jan Naeemi"
                  fill
                  sizes="(max-width: 768px) 280px, 280px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Gold frames */}
                <div className="absolute inset-3 border border-[#b88e38]/30 rounded-[30px] pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Right Side: Description and Blessing */}
          <div className="lg:col-span-7 text-left space-y-5">
            <div className="space-y-3">
              <p className="text-[10px] font-bold text-[#8c671d] uppercase tracking-[0.25em] font-royal">
                Hamare buzurgo ki duaon aur unke karam se chalne wala azeem legacy:
              </p>
              
              <div className="py-3 border-y border-[#b88e38]/15">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#1c1917] leading-normal font-sans">
                  Jan-e-Ahle Sunnat, Mufti-e-Azam Sindh, Sheikh-ul-Hadees <br />
                  <span className="gold-gradient-text text-2xl sm:text-3xl lg:text-4xl font-serif italic">
                    Mufti Muhammad Jan Naeemi
                  </span>
                </h2>
              </div>

              <p className="text-xs sm:text-sm text-[#57534e] leading-relaxed font-light">
                Aap na sirf hamare rehnuma hain, balkay hamare nihayat shafiq <strong className="text-[#1c1917] font-semibold">Ustad</strong> hain jinse humne ilm o adab seekha, aur hamare <strong className="text-[#1c1917] font-semibold">Murshid-e-Kamil</strong> hain. Hamare karobar ka ek ek qatra aap hi ki duaon ka azeem samar ha. Hamein fakhra ha ke hum aap ke dar ke adna talib-e-ilm hain.
              </p>
            </div>

            {/* Spiritual Quote box */}
            <div className="p-5 bg-white border border-[#b88e38]/25 rounded-2xl flex gap-3.5 text-left items-start shadow-xs">
              <Quote className="w-6 h-6 text-[#8c671d] shrink-0 opacity-70 rotate-180 mt-1" />
              <p className="text-xs text-[#292524] leading-relaxed italic font-serif">
                &ldquo;Naeemi Naam Hai Mohabbat Ka&rdquo; sirf ek tagline nahi, balkay hamare ustad o murshid ki sikhai hui pakeezah mohabbat ka amli izhar hai jo hum har bottle ke sath aap tak pohnchate hain.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 2. SECTION 2: Founder & Master Perfumer */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        
        {/* Left Col: Master Perfumer Presentation Frame */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative group w-full max-w-[280px] aspect-[4/5] rounded-[36px] overflow-hidden p-2 bg-gradient-to-br from-[#b88e38]/30 to-white shadow-xl border border-[#b88e38]/30">
            <div className="w-full h-full rounded-[28px] overflow-hidden relative bg-white flex flex-col items-center justify-center border border-[#b88e38]/15 p-6 text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-[#faf8f5] border border-[#b88e38]/40 flex items-center justify-center text-[#8c671d] shadow-sm">
                <User className="w-7 h-7" />
              </div>

              <div>
                <h4 className="font-royal font-bold text-base text-[#1c1917] tracking-wider">
                  Muhammad Yousuf Naeemi
                </h4>
                <p className="text-[10px] text-[#8c671d] uppercase tracking-widest font-semibold mt-0.5">
                  Founder & Master Perfumer
                </p>
              </div>

              <p className="text-[11px] text-[#57534e] font-light leading-relaxed">
                Dedicated craftsman carrying forward the name, values, and blessings of his Murshid.
              </p>

              <div className="absolute inset-2.5 border border-[#b88e38]/15 rounded-[22px] pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Right Col: Story */}
        <div className="lg:col-span-7 space-y-5 text-left">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#8c671d] font-royal flex items-center gap-2">
            <BookOpen className="w-3.5 h-3.5 text-[#b88e38]" />
            About The Founder
          </span>

          <h3 className="text-3xl sm:text-4xl font-royal font-bold text-[#1c1917] tracking-wide leading-tight">
            Carrying Forward The Heritage of <br />
            <span className="gold-gradient-text italic font-serif">
              Reverence & Devotion
            </span>
          </h3>

          <div className="text-xs sm:text-sm text-[#57534e] space-y-3.5 leading-relaxed font-light">
            <p>
              Main <strong className="text-[#1c1917] font-semibold">Muhammad Yousuf Naeemi</strong>, NAEEMI FRAGRANCE ka founder, apne aap ko nihayat khush-naseeb samajhta hoon ke mujhe mere <strong className="text-[#1c1917] font-semibold">Ustad aur Murshid Mufti Muhammad Jan Naeemi</strong> ke zair-e-saaya taleem o tarbiyat hasil karne ka azeem sharaf mila.
            </p>
            <p>
              Is fragrance house ki bunyad sirf tijarat ke liye nahi, balkay mere ustad ke rohani naam ke sath juday huay aitemad aur pakeezgi ko aam karne ke liye rakhi gayi thi. Hum har bottle ko tayyar karne se lekar uski packaging tak is baat ka khususi ahtimam karte hain ke hamare har scent mein sachi lagan aur pakeezah mohabbat ka ahasas shamil ho.
            </p>
          </div>
        </div>

      </section>

      {/* 3. SECTION 3: Scent Craft & Heritage */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#b88e38]/20 space-y-4 text-left shadow-md">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#8c671d] font-royal">
            Our Craft
          </span>
          <h3 className="text-xl sm:text-2xl font-royal font-bold text-[#1c1917]">
            Pure Oils, Handcrafted in Small Batches
          </h3>
          <p className="text-xs text-[#57534e] leading-relaxed font-light">
            Unlike commercial perfumes that fade in an hour or two, every batch of Naeemi Fragrance is blended by hand in small quantities. We use authentic agarwood, pure amber, and natural flower extracts, giving you a smooth, rich scent that develops beautifully throughout the day.
          </p>
        </div>

        <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#b88e38]/30 space-y-4 text-left shadow-md">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#8c671d] font-royal">
            Long-Lasting Quality
          </span>
          <h3 className="text-xl sm:text-2xl font-royal font-bold text-[#1c1917]">
            Formulated to Last 12 to 14+ Hours
          </h3>
          <p className="text-xs text-[#57534e] leading-relaxed font-light">
            We use high perfume oil concentrations (25% to 35% Extrait de Parfum). This means the fragrance stays noticeable on your clothes and skin for hours, performing reliably even in Pakistan's warm weather.
          </p>
        </div>
      </section>

      {/* 4. SECTION 4: Brand Values */}
      <section className="p-8 sm:p-12 rounded-3xl bg-[#f5efe6] border border-[#b88e38]/20 space-y-8 text-center">
        <div className="max-w-lg mx-auto space-y-2">
          <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#8c671d] font-royal">
            Our Principles
          </span>
          <h2 className="text-2xl sm:text-3xl font-royal font-bold text-[#1c1917]">
            Built on Trust, Honesty & Care
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-[#b88e38]/20 p-6 rounded-2xl space-y-3 text-center flex flex-col items-center shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-[#faf8f5] text-[#8c671d] border border-[#b88e38]/25 flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <h4 className="font-royal font-bold text-[#1c1917] text-sm">Long Lasting</h4>
            <p className="text-xs text-[#57534e] font-light leading-relaxed">
              We never cut corners on oil concentration. Our fragrances leave a lasting, pleasant impression.
            </p>
          </div>

          <div className="bg-white border border-[#b88e38]/20 p-6 rounded-2xl space-y-3 text-center flex flex-col items-center shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-[#faf8f5] text-[#8c671d] border border-[#b88e38]/25 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="font-royal font-bold text-[#1c1917] text-sm">Authentic Ingredients</h4>
            <p className="text-xs text-[#57534e] font-light leading-relaxed">
              Our Ouds are imported from reputable distillers, and our floral oils are sourced from Taif and Grasse.
            </p>
          </div>

          <div className="bg-white border border-[#b88e38]/20 p-6 rounded-2xl space-y-3 text-center flex flex-col items-center shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-[#faf8f5] text-[#8c671d] border border-[#b88e38]/25 flex items-center justify-center">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <h4 className="font-royal font-bold text-[#1c1917] text-sm">Personal Attention</h4>
            <p className="text-xs text-[#57534e] font-light leading-relaxed">
              True to "Naam Hai Mohabbat Ka", we personally inspect and carefully package every order before sending it out.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="text-center py-8 border-t border-[#b88e38]/15 space-y-4">
        <h3 className="text-2xl font-royal font-bold text-[#1c1917]">Discover Our Fragrances</h3>
        <p className="text-xs text-[#57534e] max-w-sm mx-auto font-light">
          Explore our collection of authentic attars and long-lasting luxury perfumes.
        </p>
        <div className="pt-2 flex justify-center">
          <Link href="/shop" className="px-8 py-3.5 rounded-xl gold-btn text-xs font-semibold flex items-center gap-2 text-white shadow-md cursor-pointer">
            <span>Shop Collection</span>
            <ArrowRight className="w-4 h-4 text-white" />
          </Link>
        </div>
      </section>

    </div>
  );
}
