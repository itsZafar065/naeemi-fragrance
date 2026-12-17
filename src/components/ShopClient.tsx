"use client";

import React, { useState, useEffect, useMemo, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { type Perfume } from "@/context/AdminContext";
import { FragranceCard } from "@/components/FragranceCard";
import {
  Search,
  SlidersHorizontal,
  RotateCcw,
  ArrowUpDown,
  Sparkles,
  Crown,
  X,
  ShieldCheck,
  ChevronDown,
  Check
} from "lucide-react";

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

function ShopContent({ products }: { products: Perfume[] }) {
  const searchParams = useSearchParams();

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedType, setSelectedType] = useState<string>("All");
  const [priceRange, setPriceRange] = useState<number>(15000);
  const [sortBy, setSortBy] = useState<string>("featured");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);
  
  // Mobile UI state
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  // Close custom sort dropdown when clicking outside or pressing Escape
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        setIsSortOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsSortOpen(false);
      }
    }
    if (isSortOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isSortOpen]);

  // Sync category and search query filters with URL parameters
  useEffect(() => {
    const categoryParam = searchParams.get("category");
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }

    const queryParam = searchParams.get("query");
    if (queryParam) {
      setSearchQuery(decodeURIComponent(queryParam));
    }
  }, [searchParams]);

  // Lock body scroll when mobile filter sheet is open
  useEffect(() => {
    if (showFiltersMobile) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [showFiltersMobile]);

  // Categories & Counts
  const categories = useMemo(() => {
    return ["All", ...Array.from(new Set(products.map((p) => p.category).filter(Boolean)))];
  }, [products]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: products.length };
    products.forEach((p) => {
      if (p.category) {
        counts[p.category] = (counts[p.category] || 0) + 1;
      }
    });
    return counts;
  }, [products]);

  const typesMap = [
    { value: "All", label: "All Types" },
    { value: "Extrait de Parfum", label: "Extrait de Parfum (Long Lasting)" },
    { value: "Eau de Parfum (EDP)", label: "Eau de Parfum" },
    { value: "Eau de Toilette (EDT)", label: "Eau de Toilette" },
  ];

  // Active filters count
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (selectedCategory !== "All") count++;
    if (selectedType !== "All") count++;
    if (priceRange < 15000) count++;
    if (searchQuery.trim().length > 0) count++;
    return count;
  }, [selectedCategory, selectedType, priceRange, searchQuery]);

  // Filtering and Sorting logic
  const filteredAndSortedProducts = useMemo(() => {
    const result = products.filter((product) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        (product.description && product.description.toLowerCase().includes(q)) ||
        (product.category && product.category.toLowerCase().includes(q)) ||
        (product.topNotes && product.topNotes.some((n) => n.toLowerCase().includes(q))) ||
        (product.heartNotes && product.heartNotes.some((n) => n.toLowerCase().includes(q))) ||
        (product.baseNotes && product.baseNotes.some((n) => n.toLowerCase().includes(q)));

      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      const matchesType =
        selectedType === "All" ||
        (product.type && product.type.includes(selectedType)) ||
        (selectedType === "Eau de Parfum (EDP)" && product.type === "Eau de Parfum (EDP)");
      const matchesPrice = product.price <= priceRange;

      return matchesSearch && matchesCategory && matchesType && matchesPrice;
    });

    // Sorting
    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => (b.rating || 5) - (a.rating || 5));
    }

    return result;
  }, [products, searchQuery, selectedCategory, selectedType, priceRange, sortBy]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedType("All");
    setPriceRange(15000);
    setSortBy("featured");
  };

  const currentSortLabel = SORT_OPTIONS.find((opt) => opt.value === sortBy)?.label || "Curated";

  return (
    <div className="space-y-6 sm:space-y-8 pb-20">
      
      {/* =========================================================================
          1. HEADER
          ========================================================================= */}
      <div className="relative rounded-2xl sm:rounded-3xl bg-gradient-to-b from-white via-[#fcfbf9] to-[#faf8f5] border border-[#b88e38]/25 p-4 sm:p-8 md:p-10 overflow-hidden shadow-xs">
        <div className="absolute top-0 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-[radial-gradient(ellipse_at_top_right,rgba(184,142,56,0.14)_0%,transparent_70%)] pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-2 sm:space-y-3 text-left">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white border border-[#b88e38]/30 text-[#8c671d] text-[9px] sm:text-[10px] uppercase tracking-[0.2em] font-semibold shadow-xs">
            <Crown className="w-3 h-3 text-[#b88e38]" />
            Naeemi Collection
          </div>

          <h1 className="font-serif font-black text-2xl sm:text-3xl md:text-4xl text-[#1c1917] tracking-tight leading-tight">
            All Fragrances
          </h1>

          <p className="text-xs sm:text-sm text-[#57534e] font-light leading-relaxed max-w-xl">
            Discover our collection of handcrafted attars, pure oud oils, and long-lasting perfumes made with premium ingredients.
          </p>

          {/* Quick Trust Badges on Mobile */}
          <div className="pt-1.5 flex flex-wrap items-center gap-2 sm:gap-3 text-[10px] sm:text-xs text-[#78716c]">
            <span className="inline-flex items-center bg-white/80 border border-[#b88e38]/20 px-2.5 py-0.5 rounded-md text-[10px] sm:text-xs">
              <span>100% Pure Perfume Oils</span>
            </span>
            <span className="inline-flex items-center gap-1 bg-white/80 border border-[#b88e38]/20 px-2 py-0.5 rounded-md">
              <ShieldCheck className="w-3 h-3 text-[#b88e38]" />
              <span>Free Delivery &gt; Rs. 6,000</span>
            </span>
          </div>
        </div>
      </div>

      {/* =========================================================================
          2. SEARCH & CONTROLS TOOLBAR
          ========================================================================= */}
      <div className="space-y-3">
        
        {/* Search & Actions Container */}
        <div className="bg-white border border-[#b88e38]/20 p-2.5 sm:p-3.5 rounded-2xl shadow-xs space-y-2.5 sm:space-y-0 sm:flex sm:items-center sm:gap-4 sm:justify-between">
          
          {/* Search Input */}
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Search perfumes or notes (e.g. Oud, Saffron, Rose)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-9 py-2.5 bg-[#faf8f5] border border-[#b88e38]/25 rounded-xl text-xs sm:text-sm text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38] transition-all"
            />
            <Search className="absolute left-3 top-3 w-4 h-4 text-[#78716c]" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-3 text-[#78716c] hover:text-[#1c1917] cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Controls: Filter & Sort */}
          <div className="flex items-center gap-2 justify-between sm:justify-end">
            
            {/* Mobile Filter Button */}
            <button
              onClick={() => setShowFiltersMobile(true)}
              className="lg:hidden flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3.5 py-2 bg-[#faf8f5] border border-[#b88e38]/30 hover:border-[#b88e38] rounded-xl text-xs font-semibold text-[#8c671d] shadow-xs active:scale-95 transition-all cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
              {activeFiltersCount > 0 && (
                <span className="w-4 h-4 rounded-full bg-[#b88e38] text-white text-[9px] font-bold flex items-center justify-center">
                  {activeFiltersCount}
                </span>
              )}
            </button>

            {/* Custom Luxury Sort Dropdown */}
            <div ref={sortRef} className="relative flex-1 sm:flex-initial">
              <button
                type="button"
                onClick={() => setIsSortOpen((prev) => !prev)}
                aria-expanded={isSortOpen}
                aria-haspopup="listbox"
                aria-label="Sort creations"
                className={`w-full sm:w-auto flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isSortOpen
                    ? "bg-[#faf8f5] border border-[#b88e38] text-[#8c671d] shadow-xs ring-1 ring-[#b88e38]/30"
                    : "bg-[#faf8f5] border border-[#b88e38]/30 hover:border-[#b88e38] text-[#1c1917] hover:text-[#8c671d] shadow-xs"
                }`}
              >
                <div className="flex items-center gap-1.5 truncate">
                  <ArrowUpDown className="w-3.5 h-3.5 text-[#8c671d] shrink-0" />
                  <span className="truncate">{currentSortLabel}</span>
                </div>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#8c671d] shrink-0 transition-transform duration-200 ${
                    isSortOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Floating Menu */}
              {isSortOpen && (
                <div
                  role="listbox"
                  className="absolute right-0 top-full mt-1.5 w-48 sm:w-52 bg-white/95 backdrop-blur-md border border-[#b88e38]/30 rounded-2xl shadow-xl shadow-[#b88e38]/10 py-1.5 z-40 animate-in fade-in zoom-in-95 duration-150 overflow-hidden"
                >
                  <div className="px-3.5 py-1.5 text-[10px] font-bold text-[#8c671d] uppercase tracking-wider border-b border-[#b88e38]/15 font-serif">
                    Sort Fragrances
                  </div>
                  <div className="py-1">
                    {SORT_OPTIONS.map((option) => {
                      const isSelected = sortBy === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => {
                            setSortBy(option.value);
                            setIsSortOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs text-left transition-colors cursor-pointer ${
                            isSelected
                              ? "bg-[#faf8f5] text-[#8c671d] font-semibold border-l-2 border-[#b88e38]"
                              : "text-[#57534e] hover:bg-[#faf8f5]/80 hover:text-[#1c1917] font-normal"
                          }`}
                        >
                          <span>{option.label}</span>
                          {isSelected && (
                            <Check className="w-3.5 h-3.5 text-[#8c671d] shrink-0 ml-2" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>

        {/* Horizontal Category Quick Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => {
            const count = categoryCounts[cat] || 0;
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs whitespace-nowrap border transition-all flex items-center gap-1.5 cursor-pointer ${
                  isSelected
                    ? "bg-[#faf8f5] border-[#b88e38] text-[#8c671d] font-semibold shadow-xs"
                    : "bg-white border-[#b88e38]/20 text-[#57534e] hover:border-[#b88e38]/40 hover:text-[#1c1917]"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isSelected
                      ? "bg-[#b88e38] text-white font-bold"
                      : "bg-[#f5efe6] text-[#78716c]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Filters Removable Badges */}
        {activeFiltersCount > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs text-[#78716c]">
            <span className="text-[10px] uppercase font-semibold text-[#8c671d] tracking-wider mr-1">
              Active:
            </span>

            {selectedCategory !== "All" && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#b88e38]/30 text-[#8c671d] text-[11px]">
                Category: <strong>{selectedCategory}</strong>
                <button
                  onClick={() => setSelectedCategory("All")}
                  className="hover:text-rose-600 cursor-pointer ml-0.5"
                  aria-label="Remove category filter"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {selectedType !== "All" && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#b88e38]/30 text-[#8c671d] text-[11px]">
                Type: <strong>{selectedType.split(" (")[0]}</strong>
                <button
                  onClick={() => setSelectedType("All")}
                  className="hover:text-rose-600 cursor-pointer ml-0.5"
                  aria-label="Remove type filter"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {priceRange < 15000 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#b88e38]/30 text-[#8c671d] text-[11px]">
                Max: <strong>Rs. {priceRange.toLocaleString()}</strong>
                <button
                  onClick={() => setPriceRange(15000)}
                  className="hover:text-rose-600 cursor-pointer ml-0.5"
                  aria-label="Remove price filter"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {searchQuery && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#b88e38]/30 text-[#8c671d] text-[11px]">
                Search: <strong>"{searchQuery}"</strong>
                <button
                  onClick={() => setSearchQuery("")}
                  className="hover:text-rose-600 cursor-pointer ml-0.5"
                  aria-label="Clear search"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            <button
              onClick={resetFilters}
              className="text-[10px] uppercase font-bold text-[#8c671d] hover:text-[#b88e38] underline cursor-pointer ml-1"
            >
              Reset All
            </button>
          </div>
        )}

      </div>

      {/* =========================================================================
          3. MAIN LAYOUT: DESKTOP ASIDE + PRODUCT CATALOG
          ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 sm:gap-8 items-start">
        
        {/* DESKTOP FILTERS ASIDE */}
        <aside className="hidden lg:block space-y-6 p-6 rounded-2xl bg-white border border-[#b88e38]/20 sticky top-28 shadow-sm">
          <div className="flex items-center justify-between gap-3 border-b border-[#b88e38]/15 pb-3">
            <h3 className="font-serif font-bold text-sm text-[#1c1917] uppercase tracking-wider flex items-center gap-2 min-w-0">
              <SlidersHorizontal className="w-4 h-4 text-[#8c671d] shrink-0" />
              <span className="truncate">Filter Fragrances</span>
            </h3>
            <button
              onClick={resetFilters}
              className="text-[10px] font-medium text-[#8c671d] hover:text-[#b88e38] flex items-center gap-1 transition-colors uppercase tracking-wider cursor-pointer shrink-0 whitespace-nowrap"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          </div>

          {/* Categories */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-[#8c671d] tracking-[0.2em] uppercase block font-serif">
              Fragrance Category
            </label>
            <div className="flex flex-col gap-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-left text-xs px-3 py-2 rounded-xl transition-all duration-200 flex items-center justify-between cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-[#faf8f5] text-[#8c671d] border border-[#b88e38]/40 font-semibold pl-4 shadow-xs"
                      : "text-[#57534e] hover:text-[#1c1917] hover:bg-[#faf8f5]"
                  }`}
                >
                  <span>{cat}</span>
                  <span className="text-[10px] text-[#78716c] font-normal">
                    {categoryCounts[cat] || 0}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Concentration Types */}
          <div className="space-y-2 pt-3 border-t border-[#b88e38]/15">
            <label className="text-[10px] font-bold text-[#8c671d] tracking-[0.2em] uppercase block font-serif">
              Perfume Type
            </label>
            <div className="flex flex-col gap-1">
              {typesMap.map((t) => (
                <button
                  key={t.value}
                  onClick={() => setSelectedType(t.value)}
                  className={`text-left text-xs px-3 py-2 rounded-xl transition-all duration-200 cursor-pointer ${
                    selectedType === t.value
                      ? "bg-[#faf8f5] text-[#8c671d] border border-[#b88e38]/40 font-semibold pl-4 shadow-xs"
                      : "text-[#57534e] hover:text-[#1c1917] hover:bg-[#faf8f5]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-3 pt-3 border-t border-[#b88e38]/15">
            <div className="flex justify-between text-[10px] font-bold text-[#8c671d] tracking-wider uppercase font-serif">
              <span>Max Price</span>
              <span className="text-[#8c671d] font-sans font-bold">Rs. {priceRange.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="3000"
              max="15000"
              step="500"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full accent-[#b88e38] cursor-pointer h-1.5 bg-[#f0eae1] rounded-lg appearance-none"
            />
            <div className="flex justify-between text-[9px] text-[#78716c]">
              <span>Rs. 3,000</span>
              <span>Rs. 15,000</span>
            </div>
          </div>
        </aside>

        {/* PRODUCT CATALOG CONTENT AREA */}
        <div className="lg:col-span-3">
          
          {/* Results Count Header */}
          <div className="flex items-center justify-between pb-3 text-xs text-[#78716c]">
            <span>
              Showing <strong className="text-[#1c1917]">{filteredAndSortedProducts.length}</strong> fragrances
            </span>
          </div>

          {/* Empty State */}
          {filteredAndSortedProducts.length === 0 ? (
            <div className="text-center py-16 p-8 rounded-3xl bg-white border border-[#b88e38]/20 space-y-4 shadow-xs">
              <Sparkles className="w-10 h-10 text-[#b88e38]/50 mx-auto" />
              <h3 className="font-serif font-bold text-[#1c1917] text-lg tracking-wide">
                No Fragrances Found
              </h3>
              <p className="text-xs text-[#57534e] max-w-sm mx-auto font-light leading-relaxed">
                No products match your selected filters. Try changing your search query or adjusting your filters.
              </p>
              <div className="pt-2">
                <button
                  onClick={resetFilters}
                  className="px-6 py-2.5 rounded-xl border border-[#b88e38]/40 text-[#8c671d] hover:bg-[#b88e38]/10 text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            </div>
          ) : (
            /* Responsive Product Layout: 1 card per row on mobile, 2 on tablet, 3 on desktop */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {filteredAndSortedProducts.map((product, idx) => (
                <FragranceCard
                  key={product.id}
                  product={product}
                  priority={idx < 2}
                />
              ))}
            </div>
          )}
        </div>

      </div>

      {/* =========================================================================
          4. MOBILE SLIDE-UP FILTER BOTTOM SHEET (MODAL)
          ========================================================================= */}
      {showFiltersMobile && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={() => setShowFiltersMobile(false)}
          />

          {/* Slide-up Container */}
          <div className="fixed inset-x-0 bottom-0 max-h-[85vh] bg-white rounded-t-3xl border-t border-[#b88e38]/30 shadow-2xl flex flex-col z-10 animate-in slide-in-from-bottom duration-300">
            
            {/* Header */}
            <div className="p-4 border-b border-[#b88e38]/15 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#8c671d]" />
                <h3 className="font-serif font-bold text-base text-[#1c1917]">
                  Filter Fragrances
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={resetFilters}
                  className="text-xs text-[#8c671d] font-semibold hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" /> Reset
                </button>
                <button
                  onClick={() => setShowFiltersMobile(false)}
                  className="p-1.5 rounded-full bg-[#faf8f5] text-[#78716c] hover:text-[#1c1917] cursor-pointer"
                  aria-label="Close filters"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Filters Content */}
            <div className="overflow-y-auto p-5 space-y-5">
              
              {/* Categories */}
              <div className="space-y-2">
                <label className="text-[10px] text-[#78716c] uppercase tracking-wider font-bold">
                  Fragrance Category
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-xl text-xs border transition-all cursor-pointer ${
                        selectedCategory === cat
                          ? "bg-[#faf8f5] text-[#8c671d] border-[#b88e38] font-bold shadow-xs"
                          : "bg-white border-[#b88e38]/20 text-[#57534e]"
                      }`}
                    >
                      {cat} ({categoryCounts[cat] || 0})
                    </button>
                  ))}
                </div>
              </div>

              {/* Formulation */}
              <div className="space-y-2">
                <label className="text-[10px] text-[#78716c] uppercase tracking-wider font-bold">
                  Perfume Type
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {typesMap.map((t) => (
                    <button
                      key={t.value}
                      onClick={() => setSelectedType(t.value)}
                      className={`px-3 py-1.5 rounded-xl text-xs border transition-all cursor-pointer ${
                        selectedType === t.value
                          ? "bg-[#faf8f5] text-[#8c671d] border-[#b88e38] font-bold shadow-xs"
                          : "bg-white border-[#b88e38]/20 text-[#57534e]"
                      }`}
                    >
                      {t.label.split(" (")[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-[#78716c] uppercase text-[10px]">Maximum Price</span>
                  <span className="text-[#8c671d] font-bold">Rs. {priceRange.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="3000"
                  max="15000"
                  step="500"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full accent-[#b88e38] cursor-pointer h-2 bg-[#f0eae1] rounded-lg appearance-none"
                />
                <div className="flex justify-between text-[10px] text-[#78716c]">
                  <span>Rs. 3,000</span>
                  <span>Rs. 15,000</span>
                </div>
              </div>

              {/* Sort Order */}
              <div className="space-y-2">
                <label className="text-[10px] text-[#78716c] uppercase tracking-wider font-bold">
                  Sort Order
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {SORT_OPTIONS.map((s) => (
                    <button
                      key={s.value}
                      onClick={() => setSortBy(s.value)}
                      className={`px-3 py-2 rounded-xl text-xs border text-left transition-all cursor-pointer flex items-center justify-between ${
                        sortBy === s.value
                          ? "bg-[#faf8f5] text-[#8c671d] border-[#b88e38] font-bold shadow-xs"
                          : "bg-white border-[#b88e38]/20 text-[#57534e]"
                      }`}
                    >
                      <span>{s.label}</span>
                      {sortBy === s.value && (
                        <Check className="w-3 h-3 text-[#8c671d] shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Bottom Sticky Action Bar */}
            <div className="p-4 border-t border-[#b88e38]/15 bg-white">
              <button
                onClick={() => setShowFiltersMobile(false)}
                className="w-full py-3 gold-btn text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-md cursor-pointer flex items-center justify-center gap-2"
              >
                <span>View {filteredAndSortedProducts.length} Fragrances</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export function ShopClient({ initialProducts }: { initialProducts: Perfume[] }) {
  return (
    <Suspense fallback={<div className="text-center py-20 text-[#8c671d]">Loading fragrances...</div>}>
      <ShopContent products={initialProducts} />
    </Suspense>
  );
}
