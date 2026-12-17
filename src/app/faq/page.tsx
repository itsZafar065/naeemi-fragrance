import React from "react";
import { HelpCircle, MessageCircle, Phone, Mail } from "lucide-react";
import { ClientCareNav } from "@/components/ClientCareNav";
import { FaqAccordion, type FaqItem } from "@/components/FaqAccordion";

export default function FAQPage() {
  const faqs: FaqItem[] = [
    {
      category: "Fragrance & Longevity",
      question: "How long do Naeemi fragrances last?",
      answer: "All our perfumes are made with 25% to 35% pure perfume oils (Extrait de Parfum). On skin, they easily last 8 to 12 hours, and on clothes, the scent remains noticeable for 24+ hours."
    },
    {
      category: "Returns & Testing",
      question: "Can I test the fragrance after receiving it?",
      answer: "Yes, absolutely! You can apply a few test sprays to experience the scent. If you are not completely satisfied, you can exchange it for another perfume or get a full refund within 7 days under our satisfaction guarantee."
    },
    {
      category: "Shipping & Delivery",
      question: "How long does delivery take and what are the shipping charges?",
      answer: "We deliver across Pakistan via TCS, Leopard, and Call Courier within 2 to 4 working days (24 to 48 hours for Karachi). Delivery is FREE on orders of Rs. 6,000 and above. For orders below Rs. 6,000, standard flat shipping is Rs. 250."
    },
    {
      category: "Payments",
      question: "What payment methods are accepted?",
      answer: "We provide nationwide Cash on Delivery (COD). You can also pay in advance via EasyPaisa, JazzCash, or online Bank Transfer (IBFT) by uploading your transaction screenshot during checkout."
    },
    {
      category: "Gift Packaging",
      question: "Do you offer custom wedding or corporate gift boxes?",
      answer: "Yes! We create custom gift boxes for weddings, corporate gifts, and special occasions. Message us on WhatsApp at 0309 2184760 to discuss bottle choices and custom packaging."
    },
    {
      category: "Perfume Care",
      question: "How should I store my perfumes to keep them fresh?",
      answer: "Store your perfume bottles in a cool, dry place away from direct sunlight and excessive heat (avoid storing in bathrooms). Keeping them inside their original box preserves the fragrance oils for years."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto py-4 sm:py-10 text-[#1c1917] animate-fadeIn">
      {/* Client Care Top Navigation */}
      <ClientCareNav currentPageTitle="Frequently Asked Questions" />

      {/* Main Unified Luxury Editorial Document */}
      <article className="bg-white rounded-2xl sm:rounded-3xl border border-[#b88e38]/25 p-4 sm:p-8 md:p-12 shadow-lg space-y-6 sm:space-y-10">
        
        {/* Document Header */}
        <header className="text-center space-y-3 sm:space-y-4 pb-6 sm:pb-8 border-b border-[#b88e38]/20">
          <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-[#faf8f5] border border-[#b88e38]/30 text-[#8c671d] text-[9.5px] sm:text-[10px] font-bold tracking-[0.18em] uppercase font-royal shadow-2xs">
            <HelpCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#b88e38]" />
            Help & Answers
          </div>
          <h1 className="text-xl sm:text-3xl md:text-5xl font-royal font-bold tracking-wide text-[#1c1917] leading-tight">
            Frequently Asked <span className="gold-gradient-text font-serif italic">Questions</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#57534e] max-w-xl mx-auto font-light leading-relaxed px-1 sm:px-0">
            Common questions regarding our perfumes, oil concentrations, delivery times, and easy returns.
          </p>
        </header>

        {/* Accordion Questions List (Inside the Unified Container) */}
        <FaqAccordion faqs={faqs} />

        {/* Brand Pledge Callout Box */}
        <div className="p-4 sm:p-7 rounded-2xl bg-gradient-to-r from-[#faf8f5] via-white to-[#faf8f5] border-l-4 border-[#b88e38] border-y border-r border-[#b88e38]/25 space-y-2 text-left shadow-2xs">
          <p className="text-xs sm:text-sm text-[#1c1917] font-serif italic leading-relaxed">
            &ldquo;Naeemi Naam Hai Mohabbat Ka — We treat every client query with the utmost care, transparency, and personal attention.&rdquo;
          </p>
          <p className="text-[9.5px] sm:text-[10px] font-bold uppercase tracking-widest text-[#8c671d] font-royal">
            — Ustad Yousuf Naeemi
          </p>
        </div>

        {/* Need Help / Support Footer */}
        <footer className="pt-6 sm:pt-8 border-t border-[#b88e38]/20 text-center space-y-4">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#faf8f5] border border-[#b88e38]/30 flex items-center justify-center mx-auto text-[#8c671d]">
            <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="font-royal font-bold text-sm sm:text-base text-[#1c1917]">
              Still Have a Question?
            </h3>
            <p className="text-[11px] sm:text-xs text-[#57534e] font-light max-w-md mx-auto">
              Our team is available on WhatsApp 7 days a week to help with perfume recommendations, custom orders, or order tracking.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-4 pt-2">
            <a
              href="https://wa.me/923092184760"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl gold-btn text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-sm"
            >
              <Phone className="w-3.5 h-3.5 text-white" />
              <span>Chat on WhatsApp (0309 2184760)</span>
            </a>
            <a
              href="mailto:naeemifragrance@gmail.com"
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-[#b88e38]/40 hover:border-[#b88e38] bg-white text-[#1c1917] text-xs font-semibold flex items-center justify-center gap-2 shadow-2xs transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#8c671d]" />
              <span>Email Support</span>
            </a>
          </div>
        </footer>

      </article>
    </div>
  );
}
