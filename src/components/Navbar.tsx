"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useCart } from "../context/CartContext";
import { ShoppingBag, User, Search, X, Menu, Heart, ArrowRight } from "lucide-react";

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { setIsCartOpen, cartCount, wishlist } = useCart();
  const [mounted, setMounted] = useState(false);
  const [showSearchInput, setShowSearchInput] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Secret 10-tap Admin Access
  const clickCountRef = useRef(0);
  const clickTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setShowSearchInput(false);
  }, [pathname]);

  const handleLogoClick = (e: React.MouseEvent) => {
    clickCountRef.current += 1;
    if (clickTimerRef.current) clearTimeout(clickTimerRef.current);
    if (clickCountRef.current >= 10) {
      e.preventDefault();
      clickCountRef.current = 0;
      router.push("/naeemi-fragrance-secure-vault-admin-portal");
      return;
    }
    clickTimerRef.current = setTimeout(() => {
      clickCountRef.current = 0;
    }, 4000);
  };

  const isActive = (path: string) => pathname === path;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    router.push(`/shop?query=${encodeURIComponent(searchQuery.trim())}`);
    setShowSearchInput(false);
    setSearchQuery("");
  };

  return (
    <>
      {/* STICKY LUXURY HEADER */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-[#faf8f5]/95 backdrop-blur-xl border-b border-[#b88e38]/20 shadow-[0_4px_25px_rgba(0,0,0,0.05)]"
            : "bg-[#faf8f5]/85 backdrop-blur-md border-b border-[#b88e38]/10"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* ========================================================
              MOBILE HEADER (Screen width < 768px)
              ======================================================== */}
          <div className="flex md:hidden h-16 items-center justify-between gap-2">
            
            {/* Left: Hamburger & Logo */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-1.5 -ml-1 text-[#1c1917] hover:text-[#b88e38] transition-colors focus:outline-none"
                aria-label="Open mobile menu"
              >
                <Menu className="w-5 h-5" />
              </button>

              <Link
                href="/"
                className="flex items-center gap-2 select-none"
                onClick={handleLogoClick}
              >
                <div className="relative w-9 h-9 rounded-full overflow-hidden bg-white p-0.5 border border-[#b88e38]/40 shadow-sm shrink-0">
                  <Image
                    src="/site-logo.jpeg"
                    alt="Naeemi Fragrance Crest"
                    width={36}
                    height={36}
                    priority
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <span className="font-royal font-bold text-sm tracking-widest text-[#1c1917] leading-none">
                  NAEEMI
                </span>
              </Link>
            </div>

            {/* Right: Search & Cart Icons (clean, balanced, no clutter) */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => setShowSearchInput(!showSearchInput)}
                className="p-2 text-[#57534e] hover:text-[#b88e38] transition-colors"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              <button
                onClick={() => setIsCartOpen(true)}
                className="p-2 text-[#57534e] hover:text-[#b88e38] transition-colors relative"
                aria-label="Shopping Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                {mounted && cartCount > 0 && (
                  <span className="absolute top-1 right-1 bg-gradient-to-r from-[#b88e38] to-[#9d7729] text-white text-[8px] font-black w-4 h-4 rounded-full flex items-center justify-center border border-white shadow-sm">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>

          </div>

          {/* MOBILE EXPANDED SEARCH DRAWER */}
          {showSearchInput && (
            <div className="md:hidden pb-3 pt-1 animate-fadeIn">
              <form onSubmit={handleSearchSubmit} className="relative flex items-center">
                <input
                  type="text"
                  placeholder="Search perfumes or notes (Oud, Saffron)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-9 py-2 bg-white border border-[#b88e38]/30 rounded-xl text-xs text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38]"
                  autoFocus
                />
                <Search className="absolute left-3 w-4 h-4 text-[#78716c]" />
                <button
                  type="button"
                  onClick={() => setShowSearchInput(false)}
                  className="absolute right-2.5 p-1 text-[#78716c] hover:text-[#1c1917]"
                  aria-label="Close search"
                >
                  <X className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}

          {/* ========================================================
              DESKTOP HEADER (Screen width >= 768px)
              ======================================================== */}
          <div className="hidden md:flex h-20 items-center justify-between">
            
            {/* BRAND LOGO IDENTITY */}
            <Link
              href="/"
              className="flex items-center gap-3.5 group select-none cursor-pointer"
              onClick={handleLogoClick}
            >
              <div className="relative w-12 h-12 rounded-full overflow-hidden bg-white p-0.5 border border-[#b88e38]/40 group-hover:border-[#9d7729] transition-all duration-300 shadow-[0_2px_10px_rgba(184,142,56,0.15)] group-hover:shadow-[0_4px_16px_rgba(184,142,56,0.3)] shrink-0">
                <Image
                  src="/site-logo.jpeg"
                  alt="NAEEMI FRAGRANCE Official Royal Crest"
                  width={48}
                  height={48}
                  priority
                  className="w-full h-full object-cover rounded-full transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-col">
                <span className="font-royal font-bold text-base lg:text-lg tracking-[0.18em] text-[#1c1917] group-hover:text-[#9d7729] transition-colors leading-none">
                  NAEEMI FRAGRANCE
                </span>
                <span className="font-serif italic text-[10px] lg:text-[11px] tracking-[0.2em] text-[#8c671d] mt-1 uppercase leading-none font-normal">
                  Naeemi Naam Hai Mohabbat Ka
                </span>
              </div>
            </Link>

            {/* DESKTOP REFINED NAVIGATION LINKS */}
            <nav className="flex items-center gap-8 lg:gap-10">
              <Link
                href="/"
                className={`text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 relative py-1 ${
                  isActive("/")
                    ? "text-[#9d7729] font-semibold"
                    : "text-[#57534e] hover:text-[#9d7729]"
                }`}
              >
                Home
                {isActive("/") && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#b88e38]" />
                )}
              </Link>

              <Link
                href="/shop"
                className={`text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 relative py-1 ${
                  isActive("/shop")
                    ? "text-[#9d7729] font-semibold"
                    : "text-[#57534e] hover:text-[#9d7729]"
                }`}
              >
                Shop
                {isActive("/shop") && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#b88e38]" />
                )}
              </Link>

              <Link
                href="/about"
                className={`text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 relative py-1 ${
                  isActive("/about")
                    ? "text-[#9d7729] font-semibold"
                    : "text-[#57534e] hover:text-[#9d7729]"
                }`}
              >
                About Us
                {isActive("/about") && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#b88e38]" />
                )}
              </Link>

              <Link
                href="/contact"
                className={`text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 relative py-1 ${
                  isActive("/contact")
                    ? "text-[#9d7729] font-semibold"
                    : "text-[#57534e] hover:text-[#9d7729]"
                }`}
              >
                Contact
                {isActive("/contact") && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#b88e38]" />
                )}
              </Link>
            </nav>

            {/* DESKTOP QUICK ACTION ICONS */}
            <div className="flex items-center gap-3">
              {showSearchInput ? (
                <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 w-52 animate-fadeIn">
                  <input
                    type="text"
                    placeholder="Search perfumes..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-3 py-1.5 bg-white border border-[#b88e38]/30 rounded-full text-xs text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38]"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setShowSearchInput(false)}
                    className="text-[#78716c] hover:text-[#1c1917] p-1"
                    aria-label="Close search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => setShowSearchInput(true)}
                  className="p-2.5 rounded-full text-[#57534e] hover:text-[#9d7729] hover:bg-black/5 transition-colors cursor-pointer"
                  title="Search Fragrances"
                  aria-label="Search fragrances"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}

              <Link
                href="/wishlist"
                className="p-2.5 rounded-full text-[#57534e] hover:text-[#9d7729] hover:bg-black/5 transition-colors relative cursor-pointer"
                title="Saved Fragrances"
                aria-label="Wishlist"
              >
                <Heart className={`w-5 h-5 ${mounted && wishlist.length > 0 ? "fill-[#b88e38] text-[#b88e38]" : ""}`} />
                {mounted && wishlist.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#b88e38]" />
                )}
              </Link>

              <Link
                href="/profile"
                className="p-2.5 rounded-full text-[#57534e] hover:text-[#9d7729] hover:bg-black/5 transition-colors cursor-pointer"
                title="My Account"
                aria-label="Account profile"
              >
                <User className="w-5 h-5" />
              </Link>

              <button
                onClick={() => setIsCartOpen(true)}
                className="p-2.5 rounded-full text-[#57534e] hover:text-[#9d7729] hover:bg-black/5 transition-colors relative cursor-pointer"
                title="Shopping Cart"
                aria-label={`Open cart with ${cartCount} items`}
              >
                <ShoppingBag className="w-5 h-5" />
                {mounted && cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-[#b88e38] to-[#9d7729] text-white text-[9px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center border border-white shadow-sm">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>

          </div>

        </div>
      </header>

      {/* 3. MOBILE LUXURY SLIDEOUT NAVIGATION DRAWER */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Drawer content */}
          <div className="relative w-4/5 max-w-sm h-full bg-[#faf8f5] border-r border-[#b88e38]/25 p-6 flex flex-col justify-between z-10 shadow-2xl animate-fadeIn overflow-y-auto">
            <div className="space-y-6">
              {/* Header with Logo */}
              <div className="flex items-center justify-between pb-4 border-b border-[#b88e38]/15">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-[#b88e38]/40 bg-white p-0.5">
                    <Image
                      src="/site-logo.jpeg"
                      alt="Naeemi Fragrance Crest"
                      width={40}
                      height={40}
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  <div>
                    <h3 className="font-royal font-bold text-sm text-[#1c1917] tracking-widest leading-none">
                      NAEEMI FRAGRANCE
                    </h3>
                    <p className="font-serif italic text-[9px] text-[#8c671d] mt-1 leading-none">
                      Naam Hai Mohabbat Ka
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1.5 text-[#78716c] hover:text-[#1c1917]"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Search */}
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="text"
                  placeholder="Search perfumes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#b88e38]/30 rounded-xl text-xs text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38]"
                />
                <Search className="absolute left-3 top-3 w-4 h-4 text-[#78716c]" />
              </form>

              {/* Navigation Links */}
              <nav className="flex flex-col space-y-1 pt-1">
                <Link
                  href="/"
                  className={`text-xs uppercase tracking-[0.2em] font-medium py-3 flex items-center justify-between border-b border-[#b88e38]/10 ${
                    isActive("/") ? "text-[#9d7729] font-semibold" : "text-[#1c1917] hover:text-[#9d7729]"
                  }`}
                >
                  <span>Home</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#b88e38]/50" />
                </Link>

                <Link
                  href="/shop"
                  className={`text-xs uppercase tracking-[0.2em] font-medium py-3 flex items-center justify-between border-b border-[#b88e38]/10 ${
                    isActive("/shop") ? "text-[#9d7729] font-semibold" : "text-[#1c1917] hover:text-[#9d7729]"
                  }`}
                >
                  <span>Shop</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#b88e38]/50" />
                </Link>

                <Link
                  href="/about"
                  className={`text-xs uppercase tracking-[0.2em] font-medium py-3 flex items-center justify-between border-b border-[#b88e38]/10 ${
                    isActive("/about") ? "text-[#9d7729] font-semibold" : "text-[#1c1917] hover:text-[#9d7729]"
                  }`}
                >
                  <span>About Us</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#b88e38]/50" />
                </Link>

                <Link
                  href="/more"
                  className={`text-xs uppercase tracking-[0.2em] font-medium py-3 flex items-center justify-between border-b border-[#b88e38]/10 ${
                    isActive("/more") ? "text-[#9d7729] font-semibold" : "text-[#1c1917] hover:text-[#9d7729]"
                  }`}
                >
                  <span>Help & Policies</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#b88e38]/50" />
                </Link>

                <Link
                  href="/contact"
                  className={`text-xs uppercase tracking-[0.2em] font-medium py-3 flex items-center justify-between border-b border-[#b88e38]/10 ${
                    isActive("/contact") ? "text-[#9d7729] font-semibold" : "text-[#1c1917] hover:text-[#9d7729]"
                  }`}
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#b88e38]/50" />
                </Link>

                <Link
                  href="/wishlist"
                  className="text-xs uppercase tracking-[0.2em] font-medium py-3 flex items-center justify-between border-b border-[#b88e38]/10 text-[#1c1917] hover:text-[#9d7729]"
                >
                  <span>Saved Items ({mounted ? wishlist.length : 0})</span>
                  <Heart className="w-3.5 h-3.5 text-[#b88e38]" />
                </Link>

                <Link
                  href="/profile"
                  className="text-xs uppercase tracking-[0.2em] font-medium py-3 flex items-center justify-between border-b border-[#b88e38]/10 text-[#1c1917] hover:text-[#9d7729]"
                >
                  <span>My Account</span>
                  <User className="w-3.5 h-3.5 text-[#b88e38]" />
                </Link>
              </nav>
            </div>

            {/* Bottom info */}
            <div className="pt-6 border-t border-[#b88e38]/15 space-y-2 text-xs text-[#57534e]">
              <p className="font-serif italic text-center text-[#8c671d] text-xs">
                "Naeemi Naam Hai Mohabbat Ka"
              </p>
              <p className="text-[10px] text-center text-[#78716c] tracking-wider">
                Direct WhatsApp: 0309 2184760
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
