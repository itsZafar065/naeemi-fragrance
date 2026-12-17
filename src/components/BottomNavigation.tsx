"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "../context/CartContext";
import { Home, Compass, ShoppingBag, Heart, Menu } from "lucide-react";

export const BottomNavigation: React.FC = () => {
  const pathname = usePathname();
  const { setIsCartOpen, cartCount, wishlist } = useCart();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isActive = (path: string) => pathname === path;

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white/95 backdrop-blur-2xl border-t border-[#b88e38]/20 shadow-[0_-4px_25px_rgba(0,0,0,0.06)] py-1.5 px-2 flex items-center justify-around select-none"
    >
      {/* Home */}
      <Link
        href="/"
        className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all duration-300 focus:outline-none active:scale-95 ${
          isActive("/") ? "text-[#9d7729] scale-105" : "text-[#78716c] hover:text-[#9d7729]"
        }`}
      >
        <Home className="w-5 h-5 stroke-[1.6]" />
        <span className="text-[9px] font-medium tracking-wider mt-0.5 uppercase">Home</span>
        {isActive("/") && <span className="w-1 h-1 rounded-full bg-[#9d7729] mt-0.5" />}
      </Link>

      {/* Shop */}
      <Link
        href="/shop"
        className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all duration-300 focus:outline-none active:scale-95 ${
          isActive("/shop") ? "text-[#9d7729] scale-105" : "text-[#78716c] hover:text-[#9d7729]"
        }`}
      >
        <Compass className="w-5 h-5 stroke-[1.6]" />
        <span className="text-[9px] font-medium tracking-wider mt-0.5 uppercase">Shop</span>
        {isActive("/shop") && <span className="w-1 h-1 rounded-full bg-[#9d7729] mt-0.5" />}
      </Link>

      {/* Cart Trigger */}
      <button
        onClick={() => setIsCartOpen(true)}
        className="flex flex-col items-center justify-center py-1 px-3 rounded-xl text-[#78716c] hover:text-[#9d7729] relative transition-all cursor-pointer focus:outline-none active:scale-95"
        aria-label="Open cart"
      >
        <div className="relative">
          <ShoppingBag className="w-5 h-5 stroke-[1.6]" />
          {mounted && cartCount > 0 && (
            <span className="absolute -top-1 -right-2 bg-gradient-to-r from-[#b88e38] to-[#9d7729] text-white text-[8px] font-black w-4 h-4 rounded-full flex items-center justify-center border border-white shadow-sm">
              {cartCount}
            </span>
          )}
        </div>
        <span className="text-[9px] font-medium tracking-wider mt-0.5 uppercase">Cart</span>
      </button>

      {/* Wishlist */}
      <Link
        href="/wishlist"
        className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all duration-300 focus:outline-none active:scale-95 ${
          isActive("/wishlist") ? "text-[#9d7729] scale-105" : "text-[#78716c] hover:text-[#9d7729]"
        }`}
      >
        <div className="relative">
          <Heart className={`w-5 h-5 stroke-[1.6] ${mounted && wishlist.length > 0 ? "fill-[#b88e38] text-[#b88e38]" : ""}`} />
          {mounted && wishlist.length > 0 && (
            <span className="absolute top-0 right-0 w-1.5 h-1.5 rounded-full bg-[#b88e38]" />
          )}
        </div>
        <span className="text-[9px] font-medium tracking-wider mt-0.5 uppercase">Saved</span>
        {isActive("/wishlist") && <span className="w-1 h-1 rounded-full bg-[#9d7729] mt-0.5" />}
      </Link>

      {/* More / Support & Policies */}
      <Link
        href="/more"
        className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all duration-300 focus:outline-none active:scale-95 ${
          isActive("/more") ? "text-[#9d7729] scale-105" : "text-[#78716c] hover:text-[#9d7729]"
        }`}
      >
        <Menu className="w-5 h-5 stroke-[1.6]" />
        <span className="text-[9px] font-medium tracking-wider mt-0.5 uppercase">More</span>
        {isActive("/more") && <span className="w-1 h-1 rounded-full bg-[#9d7729] mt-0.5" />}
      </Link>
    </nav>
  );
};
