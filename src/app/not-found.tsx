import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-16 space-y-5">
      <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#8c671d] font-royal">
        404 • Page Not Found
      </span>
      <h1 className="text-2xl sm:text-4xl font-serif font-bold text-[#1c1917]">
        This Fragrance Could Not Be Found
      </h1>
      <p className="text-xs sm:text-sm text-[#57534e] max-w-md font-light">
        The page or fragrance you are looking for may have moved or is no longer available.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          href="/shop"
          className="px-6 py-2.5 rounded-xl gold-btn text-white text-xs font-semibold shadow-sm"
        >
          Browse Fragrances
        </Link>
        <Link
          href="/"
          className="px-6 py-2.5 rounded-xl border border-[#b88e38]/40 text-[#8c671d] text-xs font-semibold hover:bg-[#b88e38]/10 transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
