"use client";

import React, { useState } from "react";
import { Phone, Mail, MapPin, Check, Send, Loader2, Crown } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || !message.trim()) return;

    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, message }),
      });

      const data = await res.json();
      if (res.ok) {
        setSuccess(true);
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
      } else {
        setError(data.error || "Failed to dispatch inquiry. Please try again.");
      }
    } catch {
      setError("An unexpected error occurred. Please check connection.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-12 text-[#1c1917] animate-fadeIn">
      
      {/* Header */}
      <section className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#b88e38]/30 text-[#8c671d] text-[10px] font-bold tracking-[0.25em] uppercase font-royal shadow-xs">
          <Crown className="w-3.5 h-3.5 text-[#b88e38]" />
          Get In Touch
        </div>
        <h1 className="text-3xl md:text-5xl font-royal font-bold text-[#1c1917] tracking-wide">
          Contact <br />
          <span className="gold-gradient-text italic font-serif">Naeemi Fragrance</span>
        </h1>
        <p className="text-xs sm:text-sm text-[#57534e] max-w-xl mx-auto font-light leading-relaxed">
          Have questions about our perfumes, bulk orders, or custom wedding gifting? Send us a message and we'll be happy to help.
        </p>
      </section>

      {/* Grid: Contact Details & Form */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Contact Information Cards (Col 5) */}
        <div className="md:col-span-5 space-y-5 text-left">
          <div className="p-7 rounded-3xl bg-white border border-[#b88e38]/20 space-y-6 shadow-md">
            <h3 className="font-royal font-bold text-xs uppercase tracking-widest text-[#8c671d] border-b border-[#b88e38]/15 pb-3">
              Karachi Office
            </h3>
            
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#faf8f5] border border-[#b88e38]/30 flex items-center justify-center text-[#8c671d] shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-[#78716c] uppercase tracking-wider font-royal">
                    WhatsApp & Phone
                  </p>
                  <a href="tel:03092184760" className="text-sm font-bold text-[#1c1917] hover:text-[#8c671d] transition-colors">
                    0309 2184760
                  </a>
                  <p className="text-[10px] text-[#78716c]">Mon - Sat: 11 AM - 10 PM PKT</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#faf8f5] border border-[#b88e38]/30 flex items-center justify-center text-[#8c671d] shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-[#78716c] uppercase tracking-wider font-royal">
                    Email Address
                  </p>
                  <a href="mailto:naeemifragrance@gmail.com" className="text-xs font-medium text-[#1c1917] hover:text-[#8c671d] transition-colors break-all">
                    naeemifragrance@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#faf8f5] border border-[#b88e38]/30 flex items-center justify-center text-[#8c671d] shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-[#78716c] uppercase tracking-wider font-royal">
                    Location
                  </p>
                  <p className="text-xs text-[#57534e]">
                    Bin Qasim Town, Karachi, Pakistan
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#b88e38]/15">
              <p className="text-xs text-[#8c671d] font-serif italic">
                "Naeemi Naam Hai Mohabbat Ka"
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Inquiry Form (Col 7) */}
        <div className="md:col-span-7">
          <form onSubmit={handleSubmit} className="p-7 sm:p-8 rounded-3xl bg-white border border-[#b88e38]/25 space-y-4 shadow-md text-left">
            <div className="border-b border-[#b88e38]/15 pb-3">
              <h3 className="font-royal font-bold text-base text-[#1c1917]">Send a Message</h3>
              <p className="text-xs text-[#57534e] font-light">We will respond within 24 hours.</p>
            </div>

            {success && (
              <div className="p-4 bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs rounded-xl flex items-center gap-2 shadow-xs">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Thank you! Your message has been sent. We will get back to you shortly.</span>
              </div>
            )}

            {error && (
              <div className="p-4 bg-rose-50 border border-rose-300 text-rose-800 text-xs rounded-xl shadow-xs">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-[#78716c] uppercase tracking-wider block font-royal">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Tariq Mehmood"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs bg-[#faf8f5] border border-[#b88e38]/30 rounded-xl text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-[#78716c] uppercase tracking-wider block font-royal">
                  WhatsApp / Phone
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 0300 1234567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs bg-[#faf8f5] border border-[#b88e38]/30 rounded-xl text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-[#78716c] uppercase tracking-wider block font-royal">
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="e.g. tariq@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 text-xs bg-[#faf8f5] border border-[#b88e38]/30 rounded-xl text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-[#78716c] uppercase tracking-wider block font-royal">
                Your Message
              </label>
              <textarea
                required
                rows={4}
                placeholder="Write your message or inquiry here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-2.5 text-xs bg-[#faf8f5] border border-[#b88e38]/30 rounded-xl text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38] resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-xl gold-btn font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md text-white disabled:opacity-50"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>Sending Message...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5 text-white" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        </div>

      </section>

    </div>
  );
}
