import React from "react";
import { RefreshCw, ShieldCheck, Heart, Sparkles, MessageCircle, Phone, Mail, CheckCircle2 } from "lucide-react";
import { ClientCareNav } from "@/components/ClientCareNav";

export default function ReturnsExchangePage() {
  return (
    <div className="max-w-4xl mx-auto py-4 sm:py-10 text-[#1c1917] animate-fadeIn">
      {/* Client Care Top Navigation */}
      <ClientCareNav currentPageTitle="Returns & Exchange Guarantee" />

      {/* Main Unified Luxury Editorial Document */}
      <article className="bg-white rounded-2xl sm:rounded-3xl border border-[#b88e38]/25 p-4 sm:p-8 md:p-12 shadow-lg space-y-6 sm:space-y-10">
        
        {/* Document Header */}
        <header className="text-center space-y-3 sm:space-y-4 pb-6 sm:pb-8 border-b border-[#b88e38]/20">
          <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-[#faf8f5] border border-[#b88e38]/30 text-[#8c671d] text-[9.5px] sm:text-[10px] font-bold tracking-[0.18em] uppercase font-royal shadow-2xs">
            <RefreshCw className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#b88e38]" />
            7-Day Guarantee
          </div>
          <h1 className="text-xl sm:text-3xl md:text-5xl font-royal font-bold tracking-wide text-[#1c1917] leading-tight">
            Returns & <span className="gold-gradient-text font-serif italic">Exchange Policy</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#57534e] max-w-xl mx-auto font-light leading-relaxed px-1 sm:px-0">
            Our 7-Day Guarantee — if you are not satisfied with your fragrance, exchange it or get a full refund easily.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-4 gap-y-1 text-[10px] sm:text-[11px] text-[#78716c] pt-1">
            <span className="whitespace-nowrap font-medium">7-Day Return Window</span>
            <span className="text-[#b88e38]/50">•</span>
            <span className="whitespace-nowrap font-medium">Exchange or Full Refund</span>
            <span className="text-[#b88e38]/50">•</span>
            <span className="whitespace-nowrap font-medium">Last Updated: Nov 2026</span>
          </div>
        </header>

        {/* Quick Highlights Summary Bar (Cohesive Grid with Fine Gold Borders) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 p-2.5 sm:p-5 rounded-2xl bg-[#faf8f5] border border-[#b88e38]/25">
          <div className="p-2.5 sm:p-4 rounded-xl bg-white border border-[#b88e38]/15 space-y-1 sm:space-y-1.5 text-center sm:text-left shadow-2xs flex flex-col justify-between">
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-[#f5efe6] text-[#8c671d] flex items-center justify-center mx-auto sm:mx-0 shrink-0">
              <ShieldCheck className="w-3.5 h-3.5" />
            </div>
            <div>
              <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wide sm:tracking-wider text-[#78716c] font-royal leading-tight">Guarantee Window</p>
              <p className="text-[11px] sm:text-xs font-bold text-[#1c1917] leading-tight mt-0.5">7 Days from Delivery</p>
            </div>
          </div>

          <div className="p-2.5 sm:p-4 rounded-xl bg-white border border-[#b88e38]/15 space-y-1 sm:space-y-1.5 text-center sm:text-left shadow-2xs flex flex-col justify-between">
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-[#f5efe6] text-[#8c671d] flex items-center justify-center mx-auto sm:mx-0 shrink-0">
              <RefreshCw className="w-3.5 h-3.5" />
            </div>
            <div>
              <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wide sm:tracking-wider text-[#78716c] font-royal leading-tight">Flexible Options</p>
              <p className="text-[11px] sm:text-xs font-bold text-[#1c1917] leading-tight mt-0.5">Refund or Swap</p>
            </div>
          </div>

          <div className="p-2.5 sm:p-4 rounded-xl bg-white border border-[#b88e38]/15 space-y-1 sm:space-y-1.5 text-center sm:text-left shadow-2xs flex flex-col justify-between">
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-[#f5efe6] text-[#8c671d] flex items-center justify-center mx-auto sm:mx-0 shrink-0">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <div>
              <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wide sm:tracking-wider text-[#78716c] font-royal leading-tight">Testing Policy</p>
              <p className="text-[11px] sm:text-xs font-bold text-[#1c1917] leading-tight mt-0.5">Trial Sprays Allowed</p>
            </div>
          </div>

          <div className="p-2.5 sm:p-4 rounded-xl bg-white border border-[#b88e38]/15 space-y-1 sm:space-y-1.5 text-center sm:text-left shadow-2xs flex flex-col justify-between">
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-[#f5efe6] text-[#8c671d] flex items-center justify-center mx-auto sm:mx-0 shrink-0">
              <Heart className="w-3.5 h-3.5" />
            </div>
            <div>
              <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wide sm:tracking-wider text-[#78716c] font-royal leading-tight">Settlement Time</p>
              <p className="text-[11px] sm:text-xs font-bold text-[#1c1917] leading-tight mt-0.5">Within 3 Days</p>
            </div>
          </div>
        </div>

        {/* Editorial Sections (Continuous, Structured Flow) */}
        <div className="space-y-6 sm:space-y-10 text-xs sm:text-sm text-[#57534e] leading-relaxed">
          
          {/* Section 01 */}
          <section className="space-y-2 sm:space-y-3">
            <div className="flex items-baseline gap-2 sm:gap-3">
              <span className="font-royal text-sm sm:text-lg font-bold text-[#8c671d]">01.</span>
              <h2 className="font-royal font-bold text-sm sm:text-lg text-[#1c1917] tracking-wide">
                The Naeemi Fragrance Satisfaction Guarantee
              </h2>
            </div>
            <div className="pl-4 sm:pl-8 space-y-2.5 sm:space-y-3 border-l border-[#b88e38]/20">
              <p>
                True to our motto, <em>&ldquo;Naeemi Naam Hai Mohabbat Ka&rdquo;</em>, we stand behind the quality and lasting power of every fragrance we create. We understand that choosing a perfume is a personal experience.
              </p>
              <p>
                If a scent does not suit your preference, we offer an easy and respectful <strong>7-Day Return and Exchange Policy</strong>.
              </p>
            </div>
          </section>

          {/* Section 02 */}
          <section className="space-y-2 sm:space-y-3">
            <div className="flex items-baseline gap-2 sm:gap-3">
              <span className="font-royal text-sm sm:text-lg font-bold text-[#8c671d]">02.</span>
              <h2 className="font-royal font-bold text-sm sm:text-lg text-[#1c1917] tracking-wide">
                Eligibility Criteria & Scope
              </h2>
            </div>
            <div className="pl-4 sm:pl-8 space-y-2.5 sm:space-y-3 border-l border-[#b88e38]/20">
              <p>
                To qualify for a smooth return or exchange, please ensure:
              </p>
              <div className="space-y-2.5 pt-1">
                <div className="p-3 sm:p-3.5 rounded-xl bg-[#faf8f5] border border-[#b88e38]/20 flex items-start gap-2.5 sm:gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#8c671d] shrink-0 mt-0.5" />
                  <span className="text-[11px] sm:text-xs">
                    <strong>7-Day Window:</strong> Contact our team within <strong>7 days</strong> of receiving your parcel.
                  </span>
                </div>
                <div className="p-3 sm:p-3.5 rounded-xl bg-[#faf8f5] border border-[#b88e38]/20 flex items-start gap-2.5 sm:gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#8c671d] shrink-0 mt-0.5" />
                  <span className="text-[11px] sm:text-xs">
                    <strong>Bottle Condition:</strong> The bottle must be undamaged and in its original packaging box.
                  </span>
                </div>
                <div className="p-3 sm:p-3.5 rounded-xl bg-[#faf8f5] border border-[#b88e38]/20 flex items-start gap-2.5 sm:gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#8c671d] shrink-0 mt-0.5" />
                  <span className="text-[11px] sm:text-xs">
                    <strong>Reasonable Testing:</strong> Testing sprays are welcome. The bottle should not be substantially used (more than 10-15%).
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Section 03 */}
          <section className="space-y-2 sm:space-y-3">
            <div className="flex items-baseline gap-2 sm:gap-3">
              <span className="font-royal text-sm sm:text-lg font-bold text-[#8c671d]">03.</span>
              <h2 className="font-royal font-bold text-sm sm:text-lg text-[#1c1917] tracking-wide">
                Simple 3-Step Return & Exchange Procedure
              </h2>
            </div>
            <div className="pl-4 sm:pl-8 space-y-4 border-l border-[#b88e38]/20">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 pt-1">
                <div className="p-3.5 sm:p-4 rounded-xl bg-[#faf8f5] border border-[#b88e38]/15 space-y-1.5 sm:space-y-2">
                  <div className="w-6 h-6 rounded-full bg-[#1c1917] text-[#c5a15a] font-bold text-[11px] flex items-center justify-center font-royal">
                    1
                  </div>
                  <h4 className="font-bold text-xs text-[#1c1917]">Message on WhatsApp</h4>
                  <p className="text-[11px] text-[#78716c]">
                    Send a message to our WhatsApp support (<strong>0309 2184760</strong>) with your Order ID and whether you want an exchange or refund.
                  </p>
                </div>

                <div className="p-3.5 sm:p-4 rounded-xl bg-[#faf8f5] border border-[#b88e38]/15 space-y-1.5 sm:space-y-2">
                  <div className="w-6 h-6 rounded-full bg-[#1c1917] text-[#c5a15a] font-bold text-[11px] flex items-center justify-center font-royal">
                    2
                  </div>
                  <h4 className="font-bold text-xs text-[#1c1917]">Pack the Bottle</h4>
                  <p className="text-[11px] text-[#78716c]">
                    Place the bottle safely inside its original box. We will arrange a pickup or provide our return address.
                  </p>
                </div>

                <div className="p-3.5 sm:p-4 rounded-xl bg-[#faf8f5] border border-[#b88e38]/15 space-y-1.5 sm:space-y-2">
                  <div className="w-6 h-6 rounded-full bg-[#1c1917] text-[#c5a15a] font-bold text-[11px] flex items-center justify-center font-royal">
                    3
                  </div>
                  <h4 className="font-bold text-xs text-[#1c1917]">Replacement or Refund</h4>
                  <p className="text-[11px] text-[#78716c]">
                    Once received, we immediately dispatch your replacement perfume or transfer your refund via JazzCash, EasyPaisa, or Bank within 3 days.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 04 */}
          <section className="space-y-2 sm:space-y-3">
            <div className="flex items-baseline gap-2 sm:gap-3">
              <span className="font-royal text-sm sm:text-lg font-bold text-[#8c671d]">04.</span>
              <h2 className="font-royal font-bold text-sm sm:text-lg text-[#1c1917] tracking-wide">
                Refund Channels & Settlement Timelines
              </h2>
            </div>
            <div className="pl-4 sm:pl-8 space-y-2.5 sm:space-y-3 border-l border-[#b88e38]/20">
              <p>
                Refunds are processed promptly upon safe physical receipt and quality verification of the returned parcel at our warehouse. We transfer funds directly via:
              </p>
              <ul className="space-y-2 text-xs">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8c671d] shrink-0" />
                  <span><strong>JazzCash & EasyPaisa:</strong> Instant mobile account credit.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8c671d] shrink-0" />
                  <span><strong>Online Bank Transfer (IBFT):</strong> Direct transfer to any verified Pakistani commercial bank account.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8c671d] shrink-0" />
                  <span><strong>Standard Settlement Window:</strong> Typically 24 to 72 business hours after inspection.</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Section 05 */}
          <section className="space-y-2 sm:space-y-3">
            <div className="flex items-baseline gap-2 sm:gap-3">
              <span className="font-royal text-sm sm:text-lg font-bold text-[#8c671d]">05.</span>
              <h2 className="font-royal font-bold text-sm sm:text-lg text-[#1c1917] tracking-wide">
                Damaged or Leaking Parcels Protocol
              </h2>
            </div>
            <div className="pl-4 sm:pl-8 space-y-2.5 sm:space-y-3 border-l border-[#b88e38]/20">
              <p>
                In the highly improbable event that a package arrives damaged, cracked, or leaking due to courier mishandling, you do not need to worry. Simply share a clear photograph or video of the parcel on WhatsApp within 48 hours of delivery.
              </p>
              <p>
                We will dispatch an immediate, <strong>free replacement bottle</strong> right away without lengthy delays.
              </p>
            </div>
          </section>

        </div>

        {/* Brand Pledge Callout Box */}
        <div className="p-4 sm:p-7 rounded-2xl bg-gradient-to-r from-[#faf8f5] via-white to-[#faf8f5] border-l-4 border-[#b88e38] border-y border-r border-[#b88e38]/25 space-y-2 text-left shadow-2xs">
          <p className="text-xs sm:text-sm text-[#1c1917] font-serif italic leading-relaxed">
            &ldquo;Aapka aitemad aur khushi hamare liye sab se qeemti hai. Agar koi khushboo aapke mizaj ke mutabiq na ho, to bila-jhijhak hum se rabta karein.&rdquo;
          </p>
          <p className="text-[9.5px] sm:text-[10px] font-bold uppercase tracking-widest text-[#8c671d] font-royal">
            — Naeemi Fragrance Customer Support
          </p>
        </div>

        {/* Need Help / Support Footer */}
        <footer className="pt-6 sm:pt-8 border-t border-[#b88e38]/20 text-center space-y-4">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#faf8f5] border border-[#b88e38]/30 flex items-center justify-center mx-auto text-[#8c671d]">
            <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="font-royal font-bold text-sm sm:text-base text-[#1c1917]">
              Want to Return or Exchange an Item?
            </h3>
            <p className="text-[11px] sm:text-xs text-[#57534e] font-light max-w-md mx-auto">
              Our support team is ready on WhatsApp to assist you quickly and easily.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-4 pt-2">
            <a
              href="https://wa.me/923092184760"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl gold-btn text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-sm"
            >
              <Phone className="w-3.5 h-3.5 text-white" />
              <span>WhatsApp Support (0309 2184760)</span>
            </a>
            <a
              href="mailto:naeemifragrance@gmail.com"
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-[#b88e38]/40 hover:border-[#b88e38] bg-white text-[#1c1917] text-xs font-semibold flex items-center justify-center gap-2 shadow-2xs transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#8c671d]" />
              <span>Email Support</span>
            </a>
          </div>
        </footer>

      </article>
    </div>
  );
}
