"use client";

import React from "react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col items-center justify-center bg-[#faf8f5] text-[#1c1917] px-4 text-center space-y-4">
        <h2 className="text-2xl font-serif font-bold">NAEEMI FRAGRANCE</h2>
        <p className="text-sm text-[#57534e] max-w-md">
          A critical error occurred while rendering the application.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="px-6 py-2.5 rounded-xl bg-[#b88e38] text-white text-xs font-semibold cursor-pointer"
        >
          Reload Application
        </button>
      </body>
    </html>
  );
}
