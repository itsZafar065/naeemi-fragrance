"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Perfume } from "../context/AdminContext";
import { useCart } from "../context/CartContext";
import { Heart, ShoppingBag, Star, Check } from "lucide-react";

interface FragranceCardProps {
  product: Perfume;
  priority?: boolean;
}

const getFriendlyType = (type: string) => {
  if (type === "Extrait de Parfum") return "Extrait de Parfum";
  if (type === "Eau de Parfum (EDP)") return "Eau de Parfum";
  if (type === "Eau de Toilette (EDT)") return "Eau de Toilette";
  return type || "Extrait de Parfum";
};

export const FragranceCard: React.FC<FragranceCardProps> = ({ product, priority = false }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const isFav = isInWishlist(product.id);
  const [justAdded, setJustAdded] = useState(false);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleAddToCartClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  const allNotes = [
    ...(product.topNotes || []),
    ...(product.heartNotes || []),
    ...(product.baseNotes || []),
  ].filter(Boolean);

  const discountPercent =
    product.regularPrice && product.regularPrice > product.price
      ? Math.round(((product.regularPrice - product.price) / product.regularPrice) * 100)
      : 0;

  return (
    <Link
      href={`/product/${product.id}`}
      className="group relative rounded-2xl sm:rounded-3xl bg-white border border-[#b88e38]/25 hover:border-[#b88e38]/60 transition-all duration-300 overflow-hidden p-3.5 sm:p-4 md:p-5 flex flex-col justify-between shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_36px_rgba(184,142,56,0.15)] text-left"
    >
      {/* 1. VISUAL FLACON SHOWCASE */}
      <div className="relative aspect-[16/11] sm:aspect-[4/5] w-full min-h-[200px] sm:min-h-[260px] rounded-xl sm:rounded-2xl overflow-hidden mb-3 bg-gradient-to-b from-[#faf8f5] to-[#f4eee4] border border-[#b88e38]/18 flex items-center justify-center">
        {/* Soft Ambient Radial Warmth */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(184,142,56,0.14)_0%,transparent_70%)] opacity-80 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Flacon Image */}
        {product.imageUrl && product.imageUrl.startsWith("linear-gradient") ? (
          <div
            className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-105"
            style={{ background: product.imageUrl }}
          />
        ) : (
          <Image
            src={product.imageUrl || "/heroimg.webp"}
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            unoptimized={Boolean(product.imageUrl?.startsWith("data:"))}
            className="z-10 object-contain p-3 sm:p-4 transition-transform duration-500 ease-out group-hover:scale-108 drop-shadow-[0_12px_24px_rgba(0,0,0,0.16)]"
          />
        )}

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 z-20 flex items-center gap-1.5">
          <span className="bg-white/95 backdrop-blur-md text-[9px] sm:text-[10px] font-semibold text-[#8c671d] tracking-widest px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full uppercase border border-[#b88e38]/30 shadow-xs">
            {product.category || "Royal"}
          </span>
          {discountPercent > 0 && (
            <span className="bg-[#b88e38] text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistClick}
          className="absolute top-2.5 right-2.5 z-20 p-2 rounded-full bg-white/90 backdrop-blur-md border border-[#b88e38]/25 text-[#78716c] hover:text-[#b88e38] hover:border-[#b88e38]/50 transition-all duration-300 cursor-pointer shadow-xs active:scale-90"
          aria-label={isFav ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
        >
          <Heart className={`w-4 h-4 transition-colors ${isFav ? "fill-[#b88e38] text-[#b88e38]" : ""}`} />
        </button>

        {/* Out of Stock Overlay */}
        {product.stock === 0 && (
          <div className="absolute inset-0 z-30 bg-white/85 backdrop-blur-xs flex items-center justify-center p-2 text-center">
            <span className="bg-[#faf8f5] border border-rose-400 text-rose-700 font-royal text-[9px] tracking-widest uppercase px-3 py-1 rounded-full shadow-sm">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* 2. PRODUCT DETAILS & DOSSIER */}
      <div className="space-y-2 flex-1 flex flex-col justify-between">
        
        <div className="space-y-1.5">
          {/* Formulation & Rating */}
          <div className="flex items-center justify-between text-[10px] sm:text-[11px] text-[#78716c] tracking-wider uppercase">
            <span className="font-medium text-[#8c671d] truncate">{getFriendlyType(product.type)}</span>
            <div className="flex items-center gap-1 text-[#8c671d] shrink-0 bg-[#faf8f5] px-2 py-0.5 rounded-full border border-[#b88e38]/20">
              <Star className="w-3 h-3 fill-[#b88e38] text-[#b88e38]" />
              <span className="font-bold text-[#1c1917]">
                {typeof product.rating === "number" ? product.rating.toFixed(1) : "5.0"}
              </span>
            </div>
          </div>

          {/* Fragrance Name */}
          <h3 className="font-serif font-bold text-base sm:text-lg md:text-xl text-[#1c1917] group-hover:text-[#9d7729] transition-colors tracking-wide leading-tight line-clamp-1">
            {product.name}
          </h3>

          {/* Olfactory Accords Preview */}
          {allNotes.length > 0 && (
            <div className="flex flex-wrap items-center gap-1 pt-0.5">
              {allNotes.slice(0, 3).map((note, idx) => (
                <span
                  key={idx}
                  className="bg-[#faf8f5] border border-[#b88e38]/25 text-[#785918] text-[9px] sm:text-[10px] px-2 py-0.5 rounded-md font-medium"
                >
                  {note}
                </span>
              ))}
              {allNotes.length > 3 && (
                <span className="text-[9px] text-[#78716c] pl-0.5 font-medium">
                  +{allNotes.length - 3}
                </span>
              )}
            </div>
          )}
        </div>

        {/* 3. PRICE & CTA ACTION */}
        <div className="pt-2.5 mt-1 border-t border-[#b88e38]/15 flex items-center justify-between gap-2">
          <div className="flex flex-col min-w-0">
            <span className="text-[9px] sm:text-[10px] text-[#78716c] tracking-wider truncate">
              {product.variants && product.variants.length > 0
                ? product.variants.map((v) => v.volume).join(" · ")
                : (product.volume || "50ml")}
            </span>
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="font-sans font-bold text-sm sm:text-base md:text-lg text-[#1c1917]">
                Rs. {product.price.toLocaleString()}
              </span>
              {product.regularPrice && product.regularPrice > product.price && (
                <span className="line-through text-[#a8a29e] text-[10px] sm:text-xs">
                  Rs. {product.regularPrice.toLocaleString()}
                </span>
              )}
            </div>
          </div>

          {/* Add to Cart Button */}
          {product.stock > 0 && (
            <button
              onClick={handleAddToCartClick}
              className={`px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl font-semibold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm active:scale-95 shrink-0 ${
                justAdded
                  ? "bg-emerald-600 text-white"
                  : "gold-btn text-white hover:scale-102"
              }`}
              title="Add to Cart"
              aria-label={`Add ${product.name} to cart`}
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span className="text-[11px]">Added</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span className="text-[11px] hidden xs:inline sm:inline">Add to Cart</span>
                </>
              )}
            </button>
          )}
        </div>

      </div>
    </Link>
  );
};
