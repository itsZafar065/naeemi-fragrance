import React from "react";
import { Truck, Clock, ShieldCheck, MapPin, Sparkles, MessageCircle, Phone, Mail, CheckCircle2 } from "lucide-react";
import { ClientCareNav } from "@/components/ClientCareNav";

export default function ShippingPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto py-4 sm:py-10 text-[#1c1917] animate-fadeIn">
      {/* Client Care Top Navigation */}
      <ClientCareNav currentPageTitle="Shipping & Delivery Policy" />

      {/* Main Unified Luxury Editorial Document */}
      <article className="bg-white rounded-2xl sm:rounded-3xl border border-[#b88e38]/25 p-4 sm:p-8 md:p-12 shadow-lg space-y-6 sm:space-y-10">
        
        {/* Document Header */}
        <header className="text-center space-y-3 sm:space-y-4 pb-6 sm:pb-8 border-b border-[#b88e38]/20">
          <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-[#faf8f5] border border-[#b88e38]/30 text-[#8c671d] text-[9.5px] sm:text-[10px] font-bold tracking-[0.18em] uppercase font-royal shadow-2xs">
            <Truck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#b88e38]" />
            Shipping & Delivery Guide
          </div>
          <h1 className="text-xl sm:text-3xl md:text-5xl font-royal font-bold tracking-wide text-[#1c1917] leading-tight">
            Shipping & <span className="gold-gradient-text font-serif italic">Delivery Policy</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#57534e] max-w-xl mx-auto font-light leading-relaxed px-1 sm:px-0">
            Every perfume is carefully packed and dispatched from Karachi directly to your doorstep across Pakistan.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-4 gap-y-1 text-[10px] sm:text-[11px] text-[#78716c] pt-1">
            <span className="whitespace-nowrap font-medium">Nationwide Coverage</span>
            <span className="text-[#b88e38]/50">•</span>
            <span className="whitespace-nowrap font-medium">Cash on Delivery</span>
            <span className="text-[#b88e38]/50">•</span>
            <span className="whitespace-nowrap font-medium">Last Updated: Nov 2026</span>
          </div>
        </header>

        {/* Quick Highlights Summary Bar (Cohesive Grid with Fine Gold Borders) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 p-2.5 sm:p-5 rounded-2xl bg-[#faf8f5] border border-[#b88e38]/25">
          <div className="p-2.5 sm:p-4 rounded-xl bg-white border border-[#b88e38]/15 space-y-1 sm:space-y-1.5 text-center sm:text-left shadow-2xs flex flex-col justify-between">
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-[#f5efe6] text-[#8c671d] flex items-center justify-center mx-auto sm:mx-0 shrink-0">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <div>
              <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wide sm:tracking-wider text-[#78716c] font-royal leading-tight">Free Shipping</p>
              <p className="text-[11px] sm:text-xs font-bold text-[#1c1917] leading-tight mt-0.5">Orders ≥ Rs. 6,000</p>
            </div>
          </div>

          <div className="p-2.5 sm:p-4 rounded-xl bg-white border border-[#b88e38]/15 space-y-1 sm:space-y-1.5 text-center sm:text-left shadow-2xs flex flex-col justify-between">
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-[#f5efe6] text-[#8c671d] flex items-center justify-center mx-auto sm:mx-0 shrink-0">
              <Clock className="w-3.5 h-3.5" />
            </div>
            <div>
              <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wide sm:tracking-wider text-[#78716c] font-royal leading-tight">Transit Time</p>
              <p className="text-[11px] sm:text-xs font-bold text-[#1c1917] leading-tight mt-0.5">2 – 4 Working Days</p>
            </div>
          </div>

          <div className="p-2.5 sm:p-4 rounded-xl bg-white border border-[#b88e38]/15 space-y-1 sm:space-y-1.5 text-center sm:text-left shadow-2xs flex flex-col justify-between">
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-[#f5efe6] text-[#8c671d] flex items-center justify-center mx-auto sm:mx-0 shrink-0">
              <ShieldCheck className="w-3.5 h-3.5" />
            </div>
            <div>
              <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wide sm:tracking-wider text-[#78716c] font-royal leading-tight">Payment Mode</p>
              <p className="text-[11px] sm:text-xs font-bold text-[#1c1917] leading-tight mt-0.5">Cash on Delivery</p>
            </div>
          </div>

          <div className="p-2.5 sm:p-4 rounded-xl bg-white border border-[#b88e38]/15 space-y-1 sm:space-y-1.5 text-center sm:text-left shadow-2xs flex flex-col justify-between">
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-[#f5efe6] text-[#8c671d] flex items-center justify-center mx-auto sm:mx-0 shrink-0">
              <MapPin className="w-3.5 h-3.5" />
            </div>
            <div>
              <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wide sm:tracking-wider text-[#78716c] font-royal leading-tight">Courier Network</p>
              <p className="text-[11px] sm:text-xs font-bold text-[#1c1917] leading-tight mt-0.5">TCS, Leopard & Call</p>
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
                Nationwide Delivery Coverage & Courier Partners
              </h2>
            </div>
            <div className="pl-4 sm:pl-8 space-y-2.5 sm:space-y-3 border-l border-[#b88e38]/20">
              <p>
                Naeemi Fragrance delivers across all cities, districts, and regions of Pakistan. Whether you reside in major cities like Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, Peshawar, and Quetta, or in smaller regional towns, we ensure safe and reliable delivery.
              </p>
              <p>
                We partner with trusted courier services — including <strong>TCS</strong>, <strong>Leopard Courier</strong>, and <strong>Call Courier</strong> — with active tracking from dispatch to delivery.
              </p>
            </div>
          </section>

          {/* Section 02 */}
          <section className="space-y-2 sm:space-y-3">
            <div className="flex items-baseline gap-2 sm:gap-3">
              <span className="font-royal text-sm sm:text-lg font-bold text-[#8c671d]">02.</span>
              <h2 className="font-royal font-bold text-sm sm:text-lg text-[#1c1917] tracking-wide">
                Shipping Rates & Free Delivery Threshold
              </h2>
            </div>
            <div className="pl-4 sm:pl-8 space-y-2.5 sm:space-y-3 border-l border-[#b88e38]/20">
              <p>
                We maintain transparent and direct shipping pricing without hidden handling or fuel surcharges:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-1">
                <div className="p-3.5 sm:p-4 rounded-xl bg-[#faf8f5] border border-[#b88e38]/20 flex items-start gap-2.5 sm:gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#8c671d] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#1c1917] block font-semibold text-xs sm:text-sm">Complimentary Free Delivery</strong>
                    <span className="text-[11px] text-[#78716c]">Applicable automatically to all orders with a net subtotal of <strong>Rs. 6,000 or above</strong>.</span>
                  </div>
                </div>
                <div className="p-3.5 sm:p-4 rounded-xl bg-[#faf8f5] border border-[#b88e38]/20 flex items-start gap-2.5 sm:gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#8c671d] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#1c1917] block font-semibold text-xs sm:text-sm">Standard Flat Shipping Fee</strong>
                    <span className="text-[11px] text-[#78716c]">A nominal fee of <strong>Rs. 250</strong> applies nationwide for orders below Rs. 6,000.</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 03 */}
          <section className="space-y-2 sm:space-y-3">
            <div className="flex items-baseline gap-2 sm:gap-3">
              <span className="font-royal text-sm sm:text-lg font-bold text-[#8c671d]">03.</span>
              <h2 className="font-royal font-bold text-sm sm:text-lg text-[#1c1917] tracking-wide">
                Order Processing & Same-Day Dispatch Cutoff
              </h2>
            </div>
            <div className="pl-4 sm:pl-8 space-y-2.5 sm:space-y-3 border-l border-[#b88e38]/20">
              <p>
                To provide the swiftest delivery experience, orders verified before <strong>2:00 PM PKT (Monday through Saturday)</strong> are hand-inspected, packed, and handed over to our courier partners on the same working day.
              </p>
              <ul className="space-y-2 text-xs">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8c671d] shrink-0" />
                  <span><strong>Karachi Deliveries:</strong> Typically delivered within 24 to 48 hours.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8c671d] shrink-0" />
                  <span><strong>Major Cities (Lahore, Islamabad, etc.):</strong> Typically delivered within 2 to 3 business days.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8c671d] shrink-0" />
                  <span><strong>Regional & Remote Areas:</strong> Typically delivered within 3 to 4 business days.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8c671d] shrink-0" />
                  <span><strong>Sundays & Public Holidays:</strong> Processed on the immediate next operating business morning.</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Section 04 */}
          <section className="space-y-2 sm:space-y-3">
            <div className="flex items-baseline gap-2 sm:gap-3">
              <span className="font-royal text-sm sm:text-lg font-bold text-[#8c671d]">04.</span>
              <h2 className="font-royal font-bold text-sm sm:text-lg text-[#1c1917] tracking-wide">
                Real-Time Tracking & Shipment Notifications
              </h2>
            </div>
            <div className="pl-4 sm:pl-8 space-y-2.5 sm:space-y-3 border-l border-[#b88e38]/20">
              <p>
                Once your order departs our atelier, you will receive an automatic Airway Bill (AWB) consignment number accompanied by an online tracking link via SMS or WhatsApp message.
              </p>
              <p>
                You can track the transit progress of your luxury parcel at every checkpoint from dispatch to out-for-delivery status.
              </p>
            </div>
          </section>

          {/* Section 05 */}
          <section className="space-y-2 sm:space-y-3">
            <div className="flex items-baseline gap-2 sm:gap-3">
              <span className="font-royal text-sm sm:text-lg font-bold text-[#8c671d]">05.</span>
              <h2 className="font-royal font-bold text-sm sm:text-lg text-[#1c1917] tracking-wide">
                Safe & Leak-Proof Packaging
              </h2>
            </div>
            <div className="pl-4 sm:pl-8 space-y-2.5 sm:space-y-3 border-l border-[#b88e38]/20">
              <p>
                Every perfume bottle is securely wrapped with protective cushioning and packed in a sturdy box. This prevents any leakage, damage, or breakage while your parcel is in transit.
              </p>
            </div>
          </section>

          {/* Section 06 */}
          <section className="space-y-2 sm:space-y-3">
            <div className="flex items-baseline gap-2 sm:gap-3">
              <span className="font-royal text-sm sm:text-lg font-bold text-[#8c671d]">06.</span>
              <h2 className="font-royal font-bold text-sm sm:text-lg text-[#1c1917] tracking-wide">
                Delivery Coordination
              </h2>
            </div>
            <div className="pl-4 sm:pl-8 space-y-2.5 sm:space-y-3 border-l border-[#b88e38]/20">
              <p>
                On the day of delivery, the courier rider will call or send an SMS before attempting delivery. Please make sure the phone number and address you provided at checkout are active and correct.
              </p>
              <p>
                If you are temporarily unavailable, the courier will re-attempt delivery before returning the parcel to us.
              </p>
            </div>
          </section>

        </div>

        {/* Brand Pledge Callout Box */}
        <div className="p-4 sm:p-7 rounded-2xl bg-gradient-to-r from-[#faf8f5] via-white to-[#faf8f5] border-l-4 border-[#b88e38] border-y border-r border-[#b88e38]/25 space-y-2 text-left shadow-2xs">
          <p className="text-xs sm:text-sm text-[#1c1917] font-serif italic leading-relaxed">
            &ldquo;Naeemi Naam Hai Mohabbat Ka — Har parcel pure aitemad, ehtiyat aur hifazat ke sath aap tak pohnchana hamari pehli zimedari ha.&rdquo;
          </p>
          <p className="text-[9.5px] sm:text-[10px] font-bold uppercase tracking-widest text-[#8c671d] font-royal">
            — Muhammad Yousuf Naeemi & Team
          </p>
        </div>

        {/* Need Help / Support Footer */}
        <footer className="pt-6 sm:pt-8 border-t border-[#b88e38]/20 text-center space-y-4">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#faf8f5] border border-[#b88e38]/30 flex items-center justify-center mx-auto text-[#8c671d]">
            <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="font-royal font-bold text-sm sm:text-base text-[#1c1917]">
              Need Help With Your Order?
            </h3>
            <p className="text-[11px] sm:text-xs text-[#57534e] font-light max-w-md mx-auto">
              Our team is available on WhatsApp to track your parcel, update addresses, or help with any questions.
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
