"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { type Perfume } from "@/context/AdminContext";
import { FragranceCard } from "@/components/FragranceCard";
import { Heart, Compass, Crown } from "lucide-react";

export function WishlistClient({ products }: { products: Perfume[] }) {
  const { wishlist } = useCart();

  // Find bookmarked products
  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="space-y-8 pb-16 max-w-6xl mx-auto text-[#1c1917]">
      <div className="space-y-2 text-left border-b border-[#b88e38]/15 pb-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#b88e38]/30 text-[#8c671d] text-[9px] uppercase tracking-[0.25em] font-royal font-semibold shadow-xs">
          <Crown className="w-3 h-3 text-[#b88e38]" />
          Saved Items
        </div>
        <h1 className="text-3xl sm:text-4xl font-royal font-bold text-[#1c1917] tracking-wide flex items-center gap-3">
          <Heart className="w-6 h-6 text-[#b88e38] fill-[#b88e38]/20" />
          My Wishlist
        </h1>
        <p className="text-xs text-[#57534e] font-light">
          Your saved collection of luxury perfumes and pure attars.
        </p>
      </div>

      {wishlistedProducts.length === 0 ? (
        <div className="text-center py-24 p-8 rounded-3xl bg-white border border-[#b88e38]/20 space-y-5 shadow-sm">
          <div className="w-16 h-16 rounded-full bg-[#faf8f5] mx-auto flex items-center justify-center text-[#8c671d] border border-[#b88e38]/30">
            <Heart className="w-8 h-8 stroke-[1.5]" />
          </div>
          <div className="space-y-2">
            <h3 className="font-royal font-bold text-[#1c1917] text-lg tracking-wide">Your Wishlist is Empty</h3>
            <p className="text-xs text-[#57534e] max-w-sm mx-auto font-light leading-relaxed">
              Save your favorite fragrances by clicking the heart icon on any product card while browsing.
            </p>
          </div>
          <p className="text-xs text-[#8c671d] font-serif italic">&ldquo;Naeemi Naam Hai Mohabbat Ka&rdquo;</p>
          <div className="pt-2">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl gold-btn text-xs font-semibold tracking-wider uppercase transition-all shadow-md text-white cursor-pointer"
            >
              <Compass className="w-4 h-4 text-white" />
              Browse Fragrances
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlistedProducts.map((product) => (
            <FragranceCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
