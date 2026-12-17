"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { type Perfume } from "@/context/AdminContext";
import { useCart } from "@/context/CartContext";
import { NoteExplorer } from "@/components/NoteExplorer";
import { FragranceCard } from "@/components/FragranceCard";
import { 
  ArrowLeft, 
  ShoppingBag, 
  Heart, 
  Star, 
  AlertCircle, 
  ShoppingCart, 
  Hourglass, 
  Wind, 
  Calendar,
  CheckCircle2,
  RotateCcw,
  Truck,
  MessageSquare,
  Crown,
  ShieldCheck,
  Check
} from "lucide-react";

const getFriendlyType = (type: string) => {
  if (type === "Extrait de Parfum") return "Extrait de Parfum (Long Lasting)";
  if (type === "Eau de Parfum (EDP)") return "Eau de Parfum";
  if (type === "Eau de Toilette (EDT)") return "Eau de Toilette";
  return type || "Extrait de Parfum";
};

const getMockReviews = (prodName: string, category: string) => {
  if (prodName === "Shams Un Naeemi") {
    return [
      { name: "Bilal Ahmad", date: "June 14, 2026", rating: 5, text: "Excellent fragrance! The saffron and vanilla notes blend beautifully. Lasts easily over 10 hours. Highly recommended." },
      { name: "Hina K.", date: "May 29, 2026", rating: 5, text: "Perfect evening fragrance. Warm and inviting amber scent. Packaging was very neat and secure." }
    ];
  }
  if (prodName === "Oud Un Naeemi") {
    return [
      { name: "Hamza Malik", date: "July 02, 2026", rating: 5, text: "A masterpiece for oud lovers. Smooth, rich, and lasts on clothes all day." },
      { name: "Aisha Khan", date: "June 18, 2026", rating: 5, text: "Truly lives up to 'Naam Hai Mohabbat Ka'. Elegant bottle, strong scent, and smells wonderful." }
    ];
  }
  if (prodName === "Qaswa") {
    return [
      { name: "Tariq Mahmood", date: "July 10, 2026", rating: 5, text: "Incredible leather fragrance. The cardamom note adds a nice spicy touch. Very long lasting." },
      { name: "Zeeshan J.", date: "June 25, 2026", rating: 4, text: "Strong, masculine, and sophisticated. The smoky cedarwood base note is great." }
    ];
  }
  return [
    { name: "Kamran Shah", date: "July 12, 2026", rating: 5, text: `One of the best ${category} fragrances I have tried. Well balanced, long lasting, and nice bottle presentation.` },
    { name: "Sania M.", date: "June 30, 2026", rating: 5, text: "Very long-lasting scent. Smells natural and premium. Naeemi Fragrance has become my favorite brand!" }
  ];
};

export function ProductDetailClient({
  product,
  relatedProducts,
}: {
  product: Perfume;
  relatedProducts: Perfume[];
}) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist, setIsCartOpen } = useCart();

  const matchingVariant = product.variants?.find((v) => v.volume === product.volume);
  const initialSize = matchingVariant
    ? matchingVariant.volume
    : product.variants && product.variants.length > 0
      ? product.variants[0].volume
      : product.volume || "50ml";

  const [selectedSize, setSelectedSize] = useState(initialSize);
  const [quantity, setQuantity] = useState(1);

  // Review states
  const [reviewsList, setReviewsList] = useState<any[]>([]);
  const [newReviewName, setNewReviewName] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewText, setNewReviewText] = useState("");
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [reviewError, setReviewError] = useState("");
  const [showReviewForm, setShowReviewForm] = useState(false);

  // Load reviews from DB
  useEffect(() => {
    fetch(`/api/reviews?productId=${product.id}`)
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setReviewsList(data);
        } else {
          setReviewsList(getMockReviews(product.name, product.category));
        }
      })
      .catch(() => {
        setReviewsList(getMockReviews(product.name, product.category));
      });
  }, [product.id, product.name, product.category]);

  const isFav = isInWishlist(product.id);

  // Dynamic price calculation based on size variant
  let calculatedPrice = product.price;
  let calculatedRegularPrice = product.regularPrice || null;
  let calculatedStock = product.stock;

  const activeVariant = product.variants?.find((v) => v.volume === selectedSize);
  if (activeVariant) {
    calculatedPrice = activeVariant.price;
    calculatedRegularPrice = activeVariant.regularPrice || null;
    calculatedStock = activeVariant.stock;
  }

  const currentDisplayImage = activeVariant?.imageUrl || product.imageUrl || "/heroimg.webp";
  const hasLowStock = calculatedStock > 0 && calculatedStock <= 5;
  const isOutOfStock = calculatedStock === 0;

  const handleAddToCart = () => {
    if (quantity > calculatedStock) return;
    const variantItem = {
      ...product,
      id: `${product.id}-${selectedSize}`,
      name: `${product.name} (${selectedSize})`,
      price: calculatedPrice,
      volume: selectedSize,
      stock: calculatedStock,
      imageUrl: currentDisplayImage,
    };
    addToCart(variantItem, quantity);
  };

  const handleBuyNow = () => {
    if (quantity > calculatedStock) return;
    const variantItem = {
      ...product,
      id: `${product.id}-${selectedSize}`,
      name: `${product.name} (${selectedSize})`,
      price: calculatedPrice,
      volume: selectedSize,
      stock: calculatedStock,
      imageUrl: currentDisplayImage,
    };
    addToCart(variantItem, quantity);
    setIsCartOpen(false);
    router.push("/checkout");
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product || !newReviewName.trim() || !newReviewText.trim()) return;

    const newRevObj = {
      productId: product.id,
      name: newReviewName.trim(),
      rating: newReviewRating,
      text: newReviewText.trim(),
    };

    try {
      setReviewError("");
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newRevObj),
      });

      if (res.ok) {
        const data = await res.json();
        setReviewsList([data.review, ...reviewsList]);
        setReviewSubmitted(true);
        setNewReviewName("");
        setNewReviewRating(5);
        setNewReviewText("");
        setShowReviewForm(false);
        setTimeout(() => setReviewSubmitted(false), 4000);
      } else {
        const data = await res.json().catch(() => null);
        setReviewError(data?.error || "Failed to submit review.");
      }
    } catch {
      setReviewError("Failed to submit review. Please try again.");
    }
  };

  // relatedProducts passed from Server Component

  return (
    <div className="space-y-16 pb-20">
      
      {/* 1. TOP BREADCRUMBS & SKU */}
      <div className="flex flex-wrap justify-between items-center gap-2 text-xs text-[#78716c]">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-[#8c671d] hover:text-[#1c1917] font-semibold transition-colors shrink-0 whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Shop</span>
        </Link>
        <span className="font-royal text-[10px] uppercase tracking-[0.15em] sm:tracking-[0.2em] text-[#8c671d] font-bold">
          Product Code: NF-0{product.id}
        </span>
      </div>

      {/* 2. MAIN HERO PRODUCT VIEW GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        
        {/* LEFT COLUMN: LARGE CINEMATIC PRODUCT PHOTOGRAPHY */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-[4/5] w-full min-h-[340px] sm:min-h-[460px] rounded-3xl overflow-hidden bg-gradient-to-b from-[#faf8f5] to-[#f4eee4] border border-[#b88e38]/25 shadow-xl flex items-center justify-center">
            
            {/* Subtle Amber Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(184,142,56,0.12)_0%,transparent_70%)] pointer-events-none" />

            {/* Product Image */}
            {currentDisplayImage && currentDisplayImage.startsWith("linear-gradient") ? (
              <div className="absolute inset-0" style={{ background: currentDisplayImage }} />
            ) : (
              <Image
                key={currentDisplayImage}
                src={currentDisplayImage}
                alt={`${product.name} ${selectedSize}`}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                unoptimized={Boolean(currentDisplayImage?.startsWith("data:"))}
                className="object-contain p-8 drop-shadow-[0_15px_30px_rgba(0,0,0,0.18)] transition-all duration-500"
              />
            )}

            {/* Wishlist Button */}
            <button
              onClick={() => toggleWishlist(product.id)}
              className="absolute top-5 right-5 p-3 rounded-full bg-white/90 backdrop-blur-md border border-[#b88e38]/30 text-[#78716c] hover:text-[#b88e38] transition-all shadow-xs cursor-pointer"
              aria-label={isFav ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            >
              <Heart className={`w-5 h-5 ${isFav ? "fill-[#b88e38] text-[#b88e38]" : ""}`} />
            </button>

            {/* Out of Stock Overlay */}
            {isOutOfStock && (
              <div className="absolute inset-0 bg-white/80 backdrop-blur-xs flex items-center justify-center">
                <span className="bg-[#faf8f5] border border-rose-400 text-rose-700 font-royal text-xs uppercase tracking-widest px-6 py-2 rounded-full shadow-md">
                  Out of Stock
                </span>
              </div>
            )}
          </div>

          {/* Size Variant Previews Gallery */}
          {product.variants && product.variants.length > 1 && (
            <div className="space-y-2 pt-2">
              <span className="text-[10px] font-bold text-[#8c671d] uppercase tracking-[0.2em] block font-royal">
                Available Sizes
              </span>
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 pb-2">
                {product.variants.map((v) => {
                  const isSelected = selectedSize === v.volume;
                  const vImg = v.imageUrl || product.imageUrl || "/heroimg.webp";
                  return (
                    <button
                      key={v.volume}
                      type="button"
                      onClick={() => setSelectedSize(v.volume)}
                      className={`relative flex items-center gap-2.5 p-2 rounded-2xl border transition-all text-left shrink-0 cursor-pointer ${
                        isSelected
                          ? "border-[#b88e38] bg-[#faf8f5] shadow-xs ring-1 ring-[#b88e38]/40"
                          : "border-[#b88e38]/20 bg-white hover:border-[#b88e38]/40"
                      }`}
                    >
                      <div className="w-10 h-10 rounded-xl overflow-hidden relative bg-[#faf8f5] shrink-0 border border-[#b88e38]/15">
                        <Image
                          src={vImg}
                          alt={`${product.name} ${v.volume}`}
                          fill
                          sizes="40px"
                          className="object-contain p-1"
                        />
                      </div>
                      <div className="pr-2">
                        <span className={`text-xs font-bold block leading-tight ${isSelected ? "text-[#8c671d]" : "text-[#1c1917]"}`}>
                          {v.volume}
                        </span>
                        <span className="text-[10px] text-[#78716c] block leading-tight font-medium">
                          Rs. {Number(v.price).toLocaleString()}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: BRANDING, PURCHASE CONTROLS, ACCORDS */}
        <div className="lg:col-span-6 space-y-6 text-left">
          
          {/* Category & Formulation Badge */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="bg-[#faf8f5] text-[#8c671d] border border-[#b88e38]/30 text-[9px] font-bold tracking-[0.25em] px-3.5 py-1.5 rounded-full uppercase font-royal flex items-center gap-1.5 shadow-xs">
              <Crown className="w-3 h-3 text-[#b88e38]" />
              {product.category || "Signature"}
            </span>
            <span className="bg-white border border-[#b88e38]/20 text-[#57534e] text-[9px] font-semibold tracking-[0.2em] px-3 py-1.5 rounded-full uppercase shadow-xs">
              {getFriendlyType(product.type)}
            </span>
          </div>

          {/* Product Title & Brand Slogan */}
          <div className="space-y-1">
            <h1 className="font-royal font-bold text-3xl sm:text-4xl lg:text-5xl text-[#1c1917] tracking-wide">
              {product.name}
            </h1>
            <p className="font-serif italic text-sm text-[#8c671d] tracking-wider">
              "Naeemi Naam Hai Mohabbat Ka"
            </p>
          </div>

          {/* Rating & Price */}
          <div className="flex flex-wrap items-center gap-6 pt-1 border-b border-[#b88e38]/15 pb-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#8c671d] bg-white px-3 py-1.5 rounded-xl border border-[#b88e38]/25 shadow-xs">
              <Star className="w-4 h-4 fill-[#b88e38] text-[#b88e38]" />
              <span className="text-[#1c1917]">{(product.rating && typeof product.rating === 'number') ? product.rating.toFixed(1) : '5.0'}</span>
              <span className="text-[#78716c]">({reviewsList.length} Customer Reviews)</span>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="font-sans font-bold text-3xl text-[#1c1917] tracking-tight">
                Rs. {calculatedPrice.toLocaleString()}
              </span>
              {calculatedRegularPrice && calculatedRegularPrice > calculatedPrice && (
                <span className="line-through text-[#a8a29e] text-base font-normal">
                  Rs. {calculatedRegularPrice.toLocaleString()}
                </span>
              )}
            </div>
          </div>

          {/* Size Variant Selector */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-[#8c671d] uppercase tracking-[0.2em] block font-royal">
              Select Size
            </span>
            <div className="flex gap-2.5 flex-wrap">
              {(product.variants && product.variants.length > 0
                ? product.variants.map((v) => v.volume)
                : [product.volume || "50ml"]
              ).map((size) => {
                const variantForSize = product.variants?.find((v) => v.volume === size);
                const isSelected = selectedSize === size;
                return (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2.5 rounded-xl border text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                      isSelected
                        ? "border-[#b88e38] bg-[#faf8f5] text-[#8c671d] shadow-xs"
                        : "border-[#b88e38]/20 bg-white text-[#57534e] hover:border-[#b88e38]/40 hover:text-[#1c1917]"
                    }`}
                  >
                    <span>{size}</span>
                    {variantForSize && (
                      <span className="text-[10px] font-normal text-[#78716c]">
                        Rs. {Number(variantForSize.price).toLocaleString()}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-[#8c671d] uppercase tracking-[0.2em] block font-royal">
              About This Fragrance
            </span>
            <p className="text-xs sm:text-sm text-[#57534e] leading-relaxed font-light bg-white border border-[#b88e38]/20 p-4 rounded-2xl shadow-xs">
              {product.description}
            </p>
          </div>

          {/* Stock Availability */}
          <div className="flex items-center gap-2 text-xs">
            {isOutOfStock ? (
              <span className="flex items-center gap-1.5 text-rose-700 font-medium bg-rose-50 px-3 py-1.5 rounded-xl border border-rose-300">
                <AlertCircle className="w-4 h-4" /> Out of Stock • Restocking soon
              </span>
            ) : hasLowStock ? (
              <span className="flex items-center gap-1.5 text-amber-800 font-medium bg-amber-50 px-3 py-1.5 rounded-xl border border-amber-300">
                <AlertCircle className="w-4 h-4 animate-pulse text-amber-700" /> Only {product.stock} bottles left in stock
              </span>
            ) : (
              <span className="text-emerald-700 font-medium flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-300">
                <Check className="w-3.5 h-3.5 text-emerald-700" /> In Stock • Ready to Ship
              </span>
            )}
          </div>

          {/* Add to Cart & Buy Now Action Controls */}
          {!isOutOfStock && (
            <div className="p-5 rounded-2xl bg-white border border-[#b88e38]/25 space-y-4 shadow-lg">
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-[#78716c] uppercase tracking-wider block font-royal">
                    Quantity
                  </span>
                  <div className="flex items-center border border-[#b88e38]/25 rounded-xl bg-[#faf8f5]">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3.5 py-1.5 text-[#78716c] hover:text-[#1c1917] transition-colors cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <span className="px-3 text-xs font-bold text-[#1c1917] min-w-[24px] text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="px-3.5 py-1.5 text-[#78716c] hover:text-[#1c1917] transition-colors cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-[#78716c] uppercase tracking-wider block font-royal">
                    Total Price
                  </span>
                  <span className="font-sans font-bold text-[#1c1917] text-xl">
                    Rs. {(calculatedPrice * quantity).toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  onClick={handleAddToCart}
                  disabled={quantity > product.stock}
                  className="py-3.5 rounded-xl border border-[#b88e38]/40 text-[#8c671d] hover:bg-[#b88e38]/10 font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add To Cart</span>
                </button>

                <button
                  onClick={handleBuyNow}
                  disabled={quantity > product.stock}
                  className="py-3.5 rounded-xl gold-btn font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-md cursor-pointer text-white"
                >
                  <ShoppingBag className="w-4 h-4 text-white" />
                  <span>Buy Now</span>
                </button>
              </div>

              {/* Guarantees */}
              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#b88e38]/15 text-[10px] text-[#57534e] text-center">
                <div className="flex flex-col items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-[#8c671d]" />
                  <span>Fast Delivery</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#8c671d]" />
                  <span>100% Pure Oils</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <RotateCcw className="w-3.5 h-3.5 text-[#8c671d]" />
                  <span>Easy Exchange</span>
                </div>
              </div>

            </div>
          )}

        </div>

      </div>

      {/* 3. PERFORMANCE METRICS & NOTE EXPLORER */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-8 border-t border-[#b88e38]/15">
        
        {/* Performance Metrics Card */}
        <div className="lg:col-span-5 p-7 rounded-3xl bg-white border border-[#b88e38]/20 flex flex-col justify-between space-y-6 shadow-md">
          <div className="space-y-2">
            <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#8c671d] font-royal">
              Performance
            </span>
            <h3 className="font-royal font-bold text-lg text-[#1c1917]">
              Longevity & Projection
            </h3>
            <p className="text-xs text-[#57534e] font-light leading-relaxed">
              Made with high concentration perfume oils that stay noticeable on your clothes and skin for hours.
            </p>
          </div>

          <div className="space-y-5 pt-2">
            {/* Longevity */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#1c1917] font-medium flex items-center gap-2">
                  <Hourglass className="w-4 h-4 text-[#8c671d]" /> Longevity
                </span>
                <span className="text-[#8c671d] font-serif italic font-semibold">12 - 14+ Hours</span>
              </div>
              <div className="w-full bg-[#f0eae1] h-1.5 rounded-full overflow-hidden border border-[#b88e38]/20">
                <div className="bg-gradient-to-r from-[#b88e38] to-[#8c671d] h-full w-[94%] rounded-full" />
              </div>
            </div>

            {/* Sillage */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#1c1917] font-medium flex items-center gap-2">
                  <Wind className="w-4 h-4 text-[#8c671d]" /> Fragrance Projection
                </span>
                <span className="text-[#8c671d] font-serif italic font-semibold">Noticeable & Strong (5-6 ft)</span>
              </div>
              <div className="w-full bg-[#f0eae1] h-1.5 rounded-full overflow-hidden border border-[#b88e38]/20">
                <div className="bg-gradient-to-r from-[#b88e38] to-[#8c671d] h-full w-[90%] rounded-full" />
              </div>
            </div>

            {/* Season */}
            <div className="flex items-center justify-between text-xs pt-3 border-t border-[#b88e38]/15">
              <span className="text-[#1c1917] font-medium flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#8c671d]" /> Best For
              </span>
              <span className="text-[#8c671d] bg-[#faf8f5] border border-[#b88e38]/30 px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-semibold shadow-xs">
                All Seasons & Evening Wear
              </span>
            </div>
          </div>
        </div>

        {/* Olfactory Pyramid Note Explorer */}
        <div className="lg:col-span-7">
          <NoteExplorer
            topNotes={product.topNotes}
            heartNotes={product.heartNotes}
            baseNotes={product.baseNotes}
          />
        </div>

      </div>

      {/* 4. CUSTOMER REVIEWS & FEEDBACK */}
      <section className="space-y-8 pt-8 border-t border-[#b88e38]/15">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#b88e38]/15 pb-4">
          <div className="space-y-1">
            <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#8c671d] font-royal">
              Customer Feedback
            </span>
            <h2 className="font-royal font-bold text-2xl sm:text-3xl text-[#1c1917] tracking-wide">
              Customer Reviews
            </h2>
          </div>

          <button
            onClick={() => setShowReviewForm(!showReviewForm)}
            className="px-5 py-2.5 rounded-xl border border-[#b88e38]/40 text-[#8c671d] hover:bg-[#b88e38]/10 text-xs font-semibold uppercase tracking-wider flex items-center gap-2 self-start sm:self-auto transition-all cursor-pointer shadow-xs"
          >
            <MessageSquare className="w-4 h-4" />
            <span>{showReviewForm ? "Close Form" : "Write a Review"}</span>
          </button>
        </div>

        {/* Review Form Drawer */}
        {showReviewForm && (
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#b88e38]/30 space-y-5 animate-fadeIn shadow-lg">
            <div className="border-b border-[#b88e38]/15 pb-3">
              <h4 className="font-royal font-bold text-base text-[#1c1917]">Write Your Review</h4>
              <p className="text-xs text-[#57534e] font-light">Share your honest experience about the scent, how long it lasted, and what you liked.</p>
            </div>

            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-[#78716c] uppercase tracking-wider block">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Tariq Mehmood"
                    value={newReviewName}
                    onChange={(e) => setNewReviewName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#faf8f5] border border-[#b88e38]/30 text-xs text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-[#78716c] uppercase tracking-wider block">Rating</label>
                  <div className="flex gap-1.5 py-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewReviewRating(star)}
                        className="cursor-pointer"
                      >
                        <Star className={`w-5 h-5 ${star <= newReviewRating ? "fill-[#b88e38] text-[#b88e38]" : "text-[#d6cebf]"}`} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-[#78716c] uppercase tracking-wider block">Your Review</label>
                <textarea
                  required
                  rows={4}
                  placeholder="How was the scent, how long did it last, and what did you think?..."
                  value={newReviewText}
                  onChange={(e) => setNewReviewText(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#faf8f5] border border-[#b88e38]/30 text-xs text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38] resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowReviewForm(false)}
                  className="px-5 py-2.5 text-xs text-[#78716c] hover:text-[#1c1917] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl gold-btn text-xs font-semibold text-white cursor-pointer shadow-sm"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        )}

        {reviewSubmitted && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs flex items-center gap-2 shadow-xs">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Thank you! Your review has been submitted successfully.</span>
          </div>
        )}

        {reviewError && (
          <div className="p-4 rounded-xl bg-rose-50 border border-rose-300 text-rose-800 text-xs shadow-xs">
            {reviewError}
          </div>
        )}

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reviewsList.map((rev, index) => (
            <div key={index} className="p-6 rounded-2xl bg-white border border-[#b88e38]/20 space-y-3 shadow-xs">
              <div className="flex justify-between items-center text-xs">
                <div>
                  <h4 className="font-serif font-bold text-[#1c1917] text-sm">{rev.name}</h4>
                  <span className="text-[9px] uppercase tracking-wider text-[#8c671d] font-semibold">Verified Buyer</span>
                </div>
                <span className="text-[10px] text-[#78716c]">{rev.date}</span>
              </div>

              <div className="flex text-[#b88e38] gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(rev.rating) ? "fill-current" : "text-[#d6cebf]"}`} />
                ))}
              </div>

              <p className="text-xs text-[#57534e] font-light leading-relaxed italic">
                "{rev.text}"
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. RELATED PRODUCTS */}
      <section className="space-y-8 pt-8 border-t border-[#b88e38]/15">
        <div className="space-y-1 text-left">
          <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#8c671d] font-royal">
            Recommendations
          </span>
          <h2 className="font-royal font-bold text-2xl sm:text-3xl text-[#1c1917] tracking-wide">
            You May Also Like
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {relatedProducts.map((p) => (
            <FragranceCard key={p.id} product={p} />
          ))}
        </div>
      </section>

    </div>
  );
}
