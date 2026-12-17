"use client";

import React, { useState } from "react";
import { 
  HelpCircle, 
  Truck, 
  RotateCcw, 
  Phone, 
  Mail, 
  MapPin, 
  ChevronRight, 
  Heart,
  MessageCircle,
  ShieldCheck,
  Crown
} from "lucide-react";

export default function MoreMenuPage() {
  const [activePolicy, setActivePolicy] = useState<string | null>("about");

  const togglePolicy = (policy: string) => {
    setActivePolicy(activePolicy === policy ? null : policy);
  };

  const policyItems = [
    {
      id: "about",
      title: "About Naeemi Fragrance",
      icon: Crown,
      content:
        "Naeemi Fragrance is dedicated to authentic, handcrafted perfumes and attars. Using pure Arabic ouds and imported perfume oils, our fragrances are formulated to last all day. True to our tagline, \"Naeemi Naam Hai Mohabbat Ka\", we prioritize genuine quality and customer happiness under the blessings of Mufti Muhammad Jan Naeemi and guidance of Ustad Yousuf."
    },
    {
      id: "shipping",
      title: "Shipping & Delivery Policy",
      icon: Truck,
      content:
        "We ship orders nationwide across Pakistan with Cash on Delivery (COD). Delivery takes 2 to 4 working days (24-48 hours in Karachi). Shipping is free on orders above Rs. 6,000, otherwise a standard Rs. 250 fee applies. All bottles are packed securely in safe packaging."
    },
    {
      id: "returns",
      title: "Returns & Exchange (7 Days)",
      icon: RotateCcw,
      content:
        "We offer an easy 7-day return and exchange guarantee. If you are not satisfied with the fragrance, contact our support team within 7 days of delivery for an exchange or full refund."
    },
    {
      id: "faq",
      title: "Frequently Asked Questions",
      icon: HelpCircle,
      isFaq: true,
      faqs: [
        {
          q: "How long do Naeemi perfumes last?",
          a: "Our fragrances are formulated at high Extrait concentration (25% to 35% oil), easily lasting 12+ hours on skin and clothes."
        },
        {
          q: "How do I place an order via Cash on Delivery?",
          a: "Add your favorite perfumes to the cart, click checkout, fill in your address, and pay cash to the rider when the package arrives."
        },
        {
          q: "Do you offer custom wedding or corporate gift boxes?",
          a: "Yes! Custom gift boxes can be arranged directly with us on WhatsApp at 0309 2184760."
        }
      ]
    },
    {
      id: "legal",
      title: "Terms of Service & Privacy Policy",
      icon: ShieldCheck,
      content:
        "We respect your privacy and protect all customer information. Your address and phone number are used only for order delivery and courier updates. We never share or sell customer data."
    }
  ];

  return (
    <div className="space-y-6 md:space-y-8 pb-16 max-w-xl md:max-w-5xl mx-auto animate-fadeIn text-[#1c1917] px-4 sm:px-6 lg:px-8 mt-2 md:mt-6">
      
      {/* 1. Header */}
      <div className="text-center space-y-1">
        <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#8c671d] font-royal block">
          Client Concierge
        </span>
        <h1 className="font-royal font-bold text-xl sm:text-2xl md:text-3xl text-[#1c1917] tracking-wide">
          Help & Information
        </h1>
        <p className="text-xs sm:text-sm text-[#78716c] font-light max-w-md mx-auto">
          Store policies, frequently asked questions, and direct atelier support.
        </p>
      </div>

      {/* 2. RESPONSIVE LAYOUT: 2-Column on Desktop, Stacked App View on Mobile */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
        
        {/* LEFT COLUMN: Modern Accordion Menu (Policies & FAQ) */}
        <div className="md:col-span-7 rounded-2xl overflow-hidden bg-white border border-[#b88e38]/25 shadow-xs divide-y divide-[#b88e38]/15 text-xs">
          {policyItems.map((item) => {
            const IconComponent = item.icon;
            const isOpen = activePolicy === item.id;

            return (
              <div key={item.id} className="transition-colors">
                <button
                  onClick={() => togglePolicy(item.id)}
                  className="w-full p-4 flex items-center justify-between text-left hover:bg-[#faf8f5] transition-colors cursor-pointer group"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    {/* Modern Bespoke Icon Badge */}
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 border ${
                      isOpen 
                        ? "bg-[#b88e38] text-white border-[#b88e38] shadow-xs" 
                        : "bg-[#faf8f5] text-[#8c671d] border-[#b88e38]/25 group-hover:border-[#b88e38] group-hover:bg-[#faf7f2]"
                    }`}>
                      <IconComponent className="w-4 h-4 stroke-[1.6]" />
                    </div>
                    
                    <span className={`font-serif font-bold text-xs sm:text-sm tracking-wide truncate ${
                      isOpen ? "text-[#8c671d]" : "text-[#1c1917] group-hover:text-[#8c671d]"
                    }`}>
                      {item.title}
                    </span>
                  </div>

                  <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                    isOpen ? "bg-[#b88e38]/15 text-[#8c671d]" : "text-[#78716c] group-hover:text-[#1c1917]"
                  }`}>
                    <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${
                      isOpen ? "rotate-90 text-[#8c671d]" : ""
                    }`} />
                  </div>
                </button>

                {/* Accordion Content */}
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 bg-[#faf8f5]/60 text-[#57534e] text-xs leading-relaxed border-t border-[#b88e38]/10 animate-fadeIn">
                    {item.isFaq && item.faqs ? (
                      <div className="space-y-3 pt-2">
                        {item.faqs.map((faq, idx) => (
                          <div key={idx} className="space-y-1 bg-white p-3 rounded-xl border border-[#b88e38]/15 shadow-2xs">
                            <p className="font-bold text-[#1c1917] text-xs">
                              {faq.q}
                            </p>
                            <p className="text-[11px] text-[#57534e] font-light leading-relaxed">
                              {faq.a}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="pt-2 font-light">
                        {item.content}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* RIGHT COLUMN: Customer Support Atelier Concierge */}
        <div className="md:col-span-5 p-5 sm:p-6 rounded-2xl bg-white border border-[#b88e38]/25 shadow-xs space-y-4 text-xs md:sticky md:top-24">
          
          <div className="flex items-center justify-between gap-3 border-b border-[#b88e38]/15 pb-3">
            <div className="space-y-0.5 min-w-0">
              <span className="text-[9px] uppercase tracking-widest font-bold text-[#8c671d] font-royal block">
                Direct Atelier Care
              </span>
              <h3 className="font-royal font-bold text-sm sm:text-base text-[#1c1917]">
                Customer Support
              </h3>
            </div>
            <a
              href="https://wa.me/923092184760"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-semibold tracking-wider uppercase transition-all shadow-xs cursor-pointer shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>

          <div className="space-y-3 text-[#57534e]">
            
            <a
              href="tel:03092184760"
              className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#faf8f5] transition-colors group"
            >
              <div className="w-8 h-8 rounded-xl bg-[#faf8f5] border border-[#b88e38]/25 flex items-center justify-center text-[#8c671d] group-hover:bg-[#b88e38] group-hover:text-white transition-colors shrink-0">
                <Phone className="w-4 h-4 stroke-[1.6]" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] uppercase tracking-wider text-[#78716c] block">Direct Phone</span>
                <span className="font-semibold text-xs text-[#1c1917] group-hover:text-[#8c671d] transition-colors">
                  0309 2184760
                </span>
              </div>
            </a>

            <a
              href="mailto:naeemifragrance@gmail.com"
              className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#faf8f5] transition-colors group"
            >
              <div className="w-8 h-8 rounded-xl bg-[#faf8f5] border border-[#b88e38]/25 flex items-center justify-center text-[#8c671d] group-hover:bg-[#b88e38] group-hover:text-white transition-colors shrink-0">
                <Mail className="w-4 h-4 stroke-[1.6]" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] uppercase tracking-wider text-[#78716c] block">Email Concierge</span>
                <span className="font-medium text-xs text-[#1c1917] group-hover:text-[#8c671d] transition-colors break-all">
                  naeemifragrance@gmail.com
                </span>
              </div>
            </a>

            <div className="flex items-center gap-3 p-2.5 rounded-xl">
              <div className="w-8 h-8 rounded-xl bg-[#faf8f5] border border-[#b88e38]/25 flex items-center justify-center text-[#8c671d] shrink-0">
                <MapPin className="w-4 h-4 stroke-[1.6]" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] uppercase tracking-wider text-[#78716c] block">Karachi Atelier</span>
                <span className="font-medium text-xs text-[#1c1917]">
                  Bin Qasim Town, Karachi, Pakistan
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* 3. MOBILE-ONLY SOCIAL CHANNELS & COPYRIGHT (Hidden on Desktop because Desktop has global Footer) */}
      <div className="text-center space-y-3 pt-4 md:hidden">
        
        <div className="flex justify-center items-center gap-3 text-[10px] font-bold tracking-widest text-[#8c671d]">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#1c1917] transition-colors"
          >
            FACEBOOK
          </a>
          <span className="text-[#b88e38]/40">•</span>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#1c1917] transition-colors"
          >
            INSTAGRAM
          </a>
          <span className="text-[#b88e38]/40">•</span>
          <a
            href="https://tiktok.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#1c1917] transition-colors"
          >
            TIKTOK
          </a>
        </div>

        <div className="text-center space-y-1 text-xs text-[#78716c] pt-1">
          <p className="text-[11px] text-[#57534e]">
            &copy; {new Date().getFullYear()} NAEEMI FRAGRANCE. All rights reserved.
          </p>
          <p className="inline-flex items-center justify-center gap-1.5 text-[11px] text-[#8c671d] font-serif">
            <span>Handcrafted with reverence</span>
            <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500 shrink-0" />
            <span>in Pakistan</span>
          </p>
        </div>

      </div>

    </div>
  );
}
