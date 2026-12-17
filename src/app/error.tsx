"use client";

import React, { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Route error boundary caught:", error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-16 space-y-5">
      <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#8c671d] font-royal">
        Something Went Wrong
      </span>
      <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1c1917]">
        Unable to load this page right now
      </h1>
      <p className="text-xs sm:text-sm text-[#57534e] max-w-md font-light">
        Please try again. If the issue persists, return to our homepage or browse the collection.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={() => reset()}
          className="px-6 py-2.5 rounded-xl gold-btn text-white text-xs font-semibold cursor-pointer shadow-sm"
        >
          Try Again
        </button>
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
