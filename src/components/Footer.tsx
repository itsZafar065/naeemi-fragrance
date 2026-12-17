"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, ArrowRight, Check, Loader } from "lucide-react";

export const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setMessage("Thank you for subscribing to our newsletter!");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.error || "Subscription could not be processed.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  };

  return (
    <footer className="hidden md:block w-full bg-[#f5efe6] text-[#1c1917] border-t border-[#b88e38]/20 mt-20 relative overflow-hidden">
      {/* Ambient background gold glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[250px] bg-[radial-gradient(ellipse_at_top,rgba(184,142,56,0.12)_0%,transparent_70%)] pointer-events-none" />

      {/* VIP NEWSLETTER BANNER (Integrated directly in footer) */}
      <div className="border-b border-[#b88e38]/15 relative z-10">
        <div className="max-w-7xl mx-auto px-6 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-2 text-left">
            <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#8c671d] block">
              Stay Connected
            </span>
            <h3 className="font-royal text-2xl sm:text-3xl font-bold tracking-wider text-[#1c1917]">
              Get Updates on New Fragrances
            </h3>
            <p className="text-xs sm:text-sm text-[#57534e] font-light max-w-lg">
              Be the first to hear about new perfume releases, special discount codes, and restocked favorites.
            </p>
          </div>

          <div className="lg:col-span-6">
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md lg:ml-auto">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                className="flex-1 px-5 py-3.5 rounded-xl bg-white border border-[#b88e38]/30 text-xs text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38] transition-all shadow-xs"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="px-6 py-3.5 rounded-xl gold-btn text-xs font-semibold flex items-center justify-center gap-2 shrink-0 transition-transform active:scale-95 cursor-pointer text-white"
              >
                {status === "loading" ? (
                  <Loader className="w-4 h-4 animate-spin text-white" />
                ) : status === "success" ? (
                  <>
                    <Check className="w-4 h-4 text-white" />
                    Joined
                  </>
                ) : (
                  <>
                    Subscribe
                    <ArrowRight className="w-3.5 h-3.5 text-white" />
                  </>
                )}
              </button>
            </form>
            {message && (
              <p className={`text-[11px] mt-2 text-left lg:text-right ${status === "success" ? "text-[#8c671d] font-medium" : "text-rose-600"}`}>
                {message}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* MAIN FOOTER COLUMNS */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 relative z-10">
        
        {/* Column 1: Brand Info & Official Emblem */}
        <div className="md:col-span-4 space-y-5">
          <Link href="/" className="flex items-center gap-3.5 select-none group">
            <div className="w-13 h-13 rounded-full overflow-hidden border border-[#b88e38]/40 bg-white p-0.5 shadow-md shrink-0">
              <Image
                src="/site-logo.jpeg"
                width={52}
                height={52}
                className="w-full h-full object-cover rounded-full transition-transform duration-500 group-hover:scale-105"
                alt="Naeemi Fragrance Official Logo"
              />
            </div>
            <div>
              <h4 className="font-royal font-bold text-base tracking-[0.2em] text-[#1c1917] leading-none">
                NAEEMI FRAGRANCE
              </h4>
              <p className="font-serif italic text-[10px] tracking-[0.2em] text-[#8c671d] uppercase mt-1 leading-none font-normal">
                Naeemi Naam Hai Mohabbat Ka
              </p>
            </div>
          </Link>

          <p className="text-xs text-[#57534e] leading-relaxed max-w-sm font-light">
            Dedicated to pure handcrafted attars and long-lasting luxury perfumes made with authentic agarwood and premium oils. Crafted with care under the blessings of Mufti Muhammad Jan Naeemi and the direction of Ustad Yousuf.
          </p>

          {/* Social Media Links */}
          <div className="flex items-center gap-3 pt-2">
            <a
              href="https://www.facebook.com/NaeemiFragrance"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-white border border-[#b88e38]/25 flex items-center justify-center text-[#57534e] hover:text-[#8c671d] hover:border-[#b88e38]/60 transition-all shadow-xs"
              title="Facebook"
              aria-label="Naeemi Fragrance on Facebook"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1V12h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z"/>
              </svg>
            </a>

            <a
              href="https://www.instagram.com/naeemi__fragrance"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-white border border-[#b88e38]/25 flex items-center justify-center text-[#57534e] hover:text-[#8c671d] hover:border-[#b88e38]/60 transition-all shadow-xs"
              title="Instagram"
              aria-label="Naeemi Fragrance on Instagram"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051c-.059 1.28-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
            </a>

            <a
              href="https://www.tiktok.com/@naeemi1998"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-white border border-[#b88e38]/25 flex items-center justify-center text-[#57534e] hover:text-[#8c671d] hover:border-[#b88e38]/60 transition-all shadow-xs"
              title="TikTok"
              aria-label="Naeemi Fragrance on TikTok"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.54-4.06-1.44-.6-.46-1.12-1.03-1.54-1.69v8.32c.07 1.94-.48 3.97-1.74 5.43-1.39 1.61-3.62 2.51-5.76 2.37-2.67-.14-5.26-1.92-6.09-4.52-.9-2.73-.24-6 1.77-7.88 1.5-1.43 3.66-2.02 5.67-1.57v4.1c-1.07-.38-2.34-.1-3.15.73-.82.82-1.05 2.19-.53 3.2.53 1.05 1.74 1.73 2.92 1.63 1.08-.06 2.05-.85 2.25-1.93.07-.36.07-.72.07-1.09V0h.01z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Column 2: Navigation Links */}
        <div className="md:col-span-2 space-y-4">
          <h5 className="font-royal text-xs font-semibold text-[#8c671d] uppercase tracking-[0.25em]">
            Quick Links
          </h5>
          <ul className="space-y-2.5 text-xs text-[#57534e]">
            <li>
              <Link href="/" className="hover:text-[#1c1917] transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/shop" className="hover:text-[#1c1917] transition-colors">
                All Fragrances
              </Link>
            </li>
            <li>
              <Link href="/shop?category=Oud" className="hover:text-[#1c1917] transition-colors">
                Oud Collection
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[#1c1917] transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#1c1917] transition-colors">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Client Sanctuary / Policies */}
        <div className="md:col-span-3 space-y-4">
          <h5 className="font-royal text-xs font-semibold text-[#8c671d] uppercase tracking-[0.25em]">
            Customer Help
          </h5>
          <ul className="space-y-2.5 text-xs text-[#57534e]">
            <li>
              <Link href="/shipping-policy" className="hover:text-[#1c1917] transition-colors">
                Shipping & Delivery
              </Link>
            </li>
            <li>
              <Link href="/returns-exchange" className="hover:text-[#1c1917] transition-colors">
                Returns & Exchange (7 Days)
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-[#1c1917] transition-colors">
                Frequently Asked Questions
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="hover:text-[#1c1917] transition-colors">
                Privacy Policy & Terms
              </Link>
            </li>
            <li>
              <Link href="/wishlist" className="hover:text-[#1c1917] transition-colors">
                My Wishlist
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Verified Contact Details */}
        <div className="md:col-span-3 space-y-4">
          <h5 className="font-royal text-xs font-semibold text-[#8c671d] uppercase tracking-[0.25em]">
            Karachi Location
          </h5>
          <div className="space-y-3 text-xs text-[#57534e]">
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#8c671d] shrink-0 mt-0.5" />
              <div>
                <a href="tel:03092184760" className="text-[#1c1917] hover:text-[#8c671d] font-medium transition-colors">
                  0309 2184760
                </a>
                <p className="text-[10px] text-[#78716c]">Mon - Sat: 11 AM - 10 PM PKT</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#8c671d] shrink-0 mt-0.5" />
              <a href="mailto:naeemifragrance@gmail.com" className="text-[#1c1917] hover:text-[#8c671d] transition-colors break-all">
                naeemifragrance@gmail.com
              </a>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#8c671d] shrink-0 mt-0.5" />
              <span className="text-[#57534e]">
                Bin Qasim Town, Karachi, Pakistan
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* COPYRIGHT & AUTHENTICITY BAR */}
      <div className="border-t border-[#b88e38]/15 bg-[#ece4d6] px-6 pt-6 pb-24 md:pb-6 text-xs text-[#57534e]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-center sm:text-left">
            <span>&copy; {new Date().getFullYear()} NAEEMI FRAGRANCE. Handcrafted with care in Pakistan.</span>
          </div>

          <div className="flex items-center gap-6 text-[10px] uppercase tracking-[0.2em] text-[#8c671d]">
            <span>100% Pure Perfume Oils</span>
            <span>•</span>
            <span>Safe Delivery</span>
            <span>•</span>
            <span>Guaranteed Quality</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
