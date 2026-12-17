"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";

export function NewsletterForm() {
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubmitting, setNewsletterSubmitting] = useState(false);
  const [newsletterError, setNewsletterError] = useState("");

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterError("");
    setNewsletterSubmitting(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsletterEmail }),
      });
      const data = await res.json();
      if (res.ok) {
        setNewsletterSubscribed(true);
        setNewsletterEmail("");
      } else {
        setNewsletterError(data.error || "Subscription failed.");
      }
    } catch {
      setNewsletterError("Connection failed. Please try again.");
    } finally {
      setNewsletterSubmitting(false);
    }
  };

  if (newsletterSubscribed) {
    return (
      <div className="mx-auto max-w-sm py-2.5 px-4 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 animate-fadeIn">
        <Check className="w-4 h-4 text-emerald-600" /> Thank you for subscribing!
      </div>
    );
  }

  return (
    <form onSubmit={handleNewsletterSubmit} className="mx-auto max-w-md space-y-2 pt-1">
      {newsletterError && (
        <div className="text-[11px] font-medium text-rose-800 bg-rose-50 border border-rose-200/50 p-2 rounded-xl text-center">
          {newsletterError}
        </div>
      )}
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="email"
          required
          placeholder="Enter your email address..."
          value={newsletterEmail}
          onChange={(e) => setNewsletterEmail(e.target.value)}
          className="flex-grow px-4 py-2.5 text-xs bg-white border border-stone-200 rounded-xl focus:outline-none focus:border-[#b88e38] w-full shadow-xs"
        />
        <button
          type="submit"
          disabled={newsletterSubmitting}
          className="px-6 py-2.5 rounded-xl gold-btn text-white font-semibold text-xs w-full sm:w-auto shrink-0 flex items-center justify-center gap-1 disabled:opacity-50 cursor-pointer shadow-xs"
        >
          {newsletterSubmitting ? "Subscribing..." : "Subscribe"}
        </button>
      </div>
    </form>
  );
}
