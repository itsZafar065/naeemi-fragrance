"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAdmin } from "@/context/AdminContext";
import { 
  ArrowLeft, 
  ShoppingBag, 
  ShieldCheck, 
  Ticket, 
  CheckCircle,
  Truck,
  Wallet,
  Landmark,
  Crown,
  Lock,
  Loader
} from "lucide-react";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartTotal, clearCart } = useCart();
  const { placeOrder, settings } = useAdmin();

  // 1. Customer Information
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  // 2. Shipping Address
  const [streetAddress, setStreetAddress] = useState("");
  const [apartment, setApartment] = useState("");
  const [city, setCity] = useState("Lahore");
  const [province, setProvince] = useState("Punjab");
  const [postalCode, setPostalCode] = useState("");

  // 3. Order Notes
  const [orderNotes, setOrderNotes] = useState("");

  // 4. Payment Method
  const [paymentMethod, setPaymentMethod] = useState<"COD" | "EASYPAISA" | "JAZZCASH" | "BANK">("COD");
  const [paymentSlipUrl, setPaymentSlipUrl] = useState<string | null>(null);
  const [uploadingSlip, setUploadingSlip] = useState(false);
  const [paymentSlipError, setPaymentSlipError] = useState("");

  // 5. Discount / Coupons
  const [couponCode, setCouponCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0); // in percent
  const [couponMessage, setCouponMessage] = useState("");
  const [couponError, setCouponError] = useState(false);

  // Success states
  const [orderComplete, setOrderComplete] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState("");

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    if (!code) return;

    setCouponMessage("Checking promo code...");
    setCouponError(false);

    try {
      const res = await fetch(`/api/coupons/validate?code=${encodeURIComponent(code)}`);
      const data = await res.json();

      if (res.ok && data.valid) {
        setAppliedDiscount(data.discount);
        setCouponMessage(`Promo code ${data.code} (${data.discount}% discount) applied!`);
        setCouponError(false);
      } else {
        setCouponMessage(data.error || "Invalid promo code.");
        setCouponError(true);
        setAppliedDiscount(0);
      }
    } catch {
      setCouponMessage("Failed to check promo code. Please try again.");
      setCouponError(true);
      setAppliedDiscount(0);
    }
  };

  // Shipping Calculations
  const shippingFee = cartTotal > 6000 ? 0 : 250;
  const discountAmount = Math.round(cartTotal * (appliedDiscount / 100));
  const finalTotal = cartTotal - discountAmount + shippingFee;

  const [checkoutError, setCheckoutError] = useState("");
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  const handleSlipUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingSlip(true);
    setPaymentSlipError("");
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Failed to upload transfer receipt.");
      }

      const data = await res.json();
      setPaymentSlipUrl(data.url);
    } catch {
      setPaymentSlipError("Receipt upload failed. Please try again or select Cash on Delivery.");
    } finally {
      setUploadingSlip(false);
    }
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !streetAddress || cart.length === 0) return;
    if (paymentMethod !== "COD" && !paymentSlipUrl && !uploadingSlip) {
      setPaymentSlipError("Please upload the transaction transfer screenshot to verify your payment.");
      return;
    }

    const fullAddress = `${streetAddress}${apartment ? `, Apt/Suite: ${apartment}` : ""}, ${city}, ${province}, PC: ${postalCode || "N/A"}${orderNotes ? ` | Note: ${orderNotes}` : ""}`;

    const orderItems = cart.map((item) => ({
      perfumeId: item.product.id.includes("-") ? item.product.id.split("-")[0] : item.product.id,
      name: item.product.name,
      quantity: item.quantity,
      price: item.product.price,
      volume: item.product.volume || item.product.variants?.[0]?.volume || "50ml",
    }));

    setCheckoutLoading(true);
    setCheckoutError("");

    const result = await placeOrder(
      name,
      email,
      phone,
      fullAddress,
      orderItems,
      finalTotal,
      paymentSlipUrl,
      couponCode ? couponCode.trim() : null
    );
    setCheckoutLoading(false);

    if (result.success) {
      setPlacedOrderId(result.orderId || "");
      setOrderComplete(true);
      clearCart();
    } else {
      setCheckoutError(result.error || "Failed to process order. Please verify details.");
    }
  };

  if (orderComplete) {
    return (
      <div className="max-w-md w-full mx-auto py-12 px-6 sm:py-16 sm:px-8 text-center space-y-6 bg-white rounded-3xl shadow-xl mt-8 border border-[#b88e38]/30 animate-fadeIn text-[#1c1917]">
        <div className="w-16 h-16 rounded-full bg-[#faf8f5] border border-[#b88e38]/40 flex items-center justify-center text-[#8c671d] mx-auto shadow-sm">
          <CheckCircle className="w-8 h-8" />
        </div>
        
        <div className="space-y-2">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#8c671d] font-royal font-bold block">
            Order Confirmed
          </span>
          <h2 className="text-2xl sm:text-3xl font-royal font-bold text-[#1c1917] tracking-wide">
            Order Successfully Placed
          </h2>
          <p className="text-xs sm:text-sm text-[#57534e] font-light leading-relaxed">
            Thank you for ordering with NAEEMI FRAGRANCE. Your order number is{" "}
            <span className="font-bold text-[#8c671d]">{placedOrderId}</span>.
          </p>
          <p className="text-[11px] text-[#78716c] font-light pt-1">
            We will dispatch your parcel to <span className="text-[#1c1917] font-semibold">{phone}</span> and send you tracking updates.
          </p>
        </div>

        <p className="text-xs text-[#8c671d] font-serif italic">
          "Naeemi Naam Hai Mohabbat Ka"
        </p>

        <button
          onClick={() => {
            router.push("/");
            setTimeout(() => window.location.reload(), 150);
          }}
          className="w-full py-3.5 rounded-xl gold-btn font-semibold text-xs tracking-wider uppercase transition-all text-white cursor-pointer shadow-md"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-16 max-w-6xl mx-auto text-[#1c1917]">
      
      {/* Header */}
      <div className="space-y-2 text-left border-b border-[#b88e38]/15 pb-4">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-xs text-[#78716c] hover:text-[#8c671d] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Shop</span>
        </Link>
        <div className="flex items-center gap-2 pt-1">
          <Crown className="w-4 h-4 text-[#b88e38]" />
          <h1 className="text-3xl sm:text-4xl font-royal font-bold text-[#1c1917] tracking-wide">
            Checkout
          </h1>
        </div>
        <p className="text-xs text-[#57534e] font-light">
          Fast delivery and safe packaging across Pakistan.
        </p>
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-24 bg-white border border-[#b88e38]/20 rounded-3xl space-y-4 shadow-sm">
          <ShoppingBag className="w-12 h-12 text-[#b88e38]/50 stroke-[1.2] mx-auto" />
          <h3 className="font-royal font-bold text-[#1c1917] text-lg tracking-wide">
            Your Cart is Empty
          </h3>
          <p className="text-xs text-[#57534e] max-w-xs mx-auto font-light">
            Select items from our collection before proceeding to checkout.
          </p>
          <Link href="/shop" className="inline-block px-7 py-3 rounded-xl gold-btn font-semibold text-xs tracking-wider text-white shadow-md cursor-pointer">
            Explore Fragrances
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Shipping form details */}
          <form id="checkout-form" onSubmit={handlePlaceOrder} className="lg:col-span-7 space-y-6">
            
            {/* 1. Customer Information */}
            <div className="p-6 sm:p-7 rounded-3xl bg-white border border-[#b88e38]/20 space-y-4 shadow-sm text-left">
              <h3 className="font-royal font-bold text-xs uppercase tracking-widest text-[#8c671d] border-b border-[#b88e38]/15 pb-3 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#faf8f5] border border-[#b88e38]/40 text-[#8c671d] text-[10px] font-bold flex items-center justify-center">
                  1
                </span>
                Contact Information
              </h3>

              {checkoutError && (
                <div className="p-3 bg-rose-50 border border-rose-300 text-rose-800 text-xs rounded-xl text-center">
                  {checkoutError}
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
                    WhatsApp / Phone Number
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
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  placeholder="For tracking receipt e.g. tariq@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs bg-[#faf8f5] border border-[#b88e38]/30 rounded-xl text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38]"
                />
              </div>
            </div>

            {/* 2. Shipping Address */}
            <div className="p-6 sm:p-7 rounded-3xl bg-white border border-[#b88e38]/20 space-y-4 shadow-sm text-left">
              <h3 className="font-royal font-bold text-xs uppercase tracking-widest text-[#8c671d] border-b border-[#b88e38]/15 pb-3 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#faf8f5] border border-[#b88e38]/40 text-[#8c671d] text-[10px] font-bold flex items-center justify-center">
                  2
                </span>
                Shipping Address
              </h3>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-[#78716c] uppercase tracking-wider block font-royal">
                    Street Address & House / Building
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="House/Plot number, street name, phase, sector..."
                    value={streetAddress}
                    onChange={(e) => setStreetAddress(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs bg-[#faf8f5] border border-[#b88e38]/30 rounded-xl text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-[#78716c] uppercase tracking-wider block font-royal">
                      Apartment / Suite (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Flat 3A, Floor 2"
                      value={apartment}
                      onChange={(e) => setApartment(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs bg-[#faf8f5] border border-[#b88e38]/30 rounded-xl text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-[#78716c] uppercase tracking-wider block font-royal">
                      Postal Code (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 75000"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs bg-[#faf8f5] border border-[#b88e38]/30 rounded-xl text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-[#78716c] uppercase tracking-wider block font-royal">
                      City
                    </label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs bg-[#faf8f5] border border-[#b88e38]/30 rounded-xl text-[#1c1917] focus:outline-none focus:border-[#b88e38] cursor-pointer"
                    >
                      <option value="Karachi">Karachi</option>
                      <option value="Lahore">Lahore</option>
                      <option value="Islamabad">Islamabad</option>
                      <option value="Rawalpindi">Rawalpindi</option>
                      <option value="Faisalabad">Faisalabad</option>
                      <option value="Peshawar">Peshawar</option>
                      <option value="Multan">Multan</option>
                      <option value="Sialkot">Sialkot</option>
                      <option value="Gujranwala">Gujranwala</option>
                      <option value="Quetta">Quetta</option>
                      <option value="Hyderabad">Hyderabad</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-[#78716c] uppercase tracking-wider block font-royal">
                      Province / Region
                    </label>
                    <select
                      value={province}
                      onChange={(e) => setProvince(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs bg-[#faf8f5] border border-[#b88e38]/30 rounded-xl text-[#1c1917] focus:outline-none focus:border-[#b88e38] cursor-pointer"
                    >
                      <option value="Sindh">Sindh</option>
                      <option value="Punjab">Punjab</option>
                      <option value="Khyber Pakhtunkhwa">Khyber Pakhtunkhwa</option>
                      <option value="Balochistan">Balochistan</option>
                      <option value="Azad Kashmir">Azad Kashmir</option>
                      <option value="Gilgit Baltistan">Gilgit Baltistan</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Delivery Method */}
            <div className="p-6 rounded-3xl bg-white border border-[#b88e38]/20 space-y-4 shadow-sm text-left">
              <h3 className="font-royal font-bold text-xs uppercase tracking-widest text-[#8c671d] border-b border-[#b88e38]/15 pb-3 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#faf8f5] border border-[#b88e38]/40 text-[#8c671d] text-[10px] font-bold flex items-center justify-center">
                  3
                </span>
                Delivery Method
              </h3>
              
              <div className="p-4 rounded-2xl border border-[#b88e38]/30 bg-[#faf8f5] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left">
                <div className="flex items-center gap-3">
                  <span className="p-2.5 bg-white border border-[#b88e38]/20 text-[#8c671d] rounded-xl shrink-0 shadow-xs">
                    <Truck className="w-5 h-5" />
                  </span>
                  <div>
                    <span className="text-xs font-bold text-[#1c1917] block">
                      {cartTotal > 6000 ? "Free Delivery" : "Standard Delivery"}
                    </span>
                    <span className="text-[10px] text-[#57534e] font-light block">
                      Doorstep delivery within 2 to 4 business days.
                    </span>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#8c671d] bg-white px-3 py-1 rounded-lg border border-[#b88e38]/25 shrink-0 shadow-xs">
                  {cartTotal > 6000 ? "FREE" : "Rs. 250"}
                </span>
              </div>
            </div>

            {/* 4. Payment Method */}
            <div className="p-6 sm:p-7 rounded-3xl bg-white border border-[#b88e38]/20 space-y-4 shadow-sm text-left">
              <h3 className="font-royal font-bold text-xs uppercase tracking-widest text-[#8c671d] border-b border-[#b88e38]/15 pb-3 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#faf8f5] border border-[#b88e38]/40 text-[#8c671d] text-[10px] font-bold flex items-center justify-center">
                  4
                </span>
                Payment Method
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* COD Option */}
                <button
                  type="button"
                  onClick={() => {
                    setPaymentMethod("COD");
                    setPaymentSlipUrl(null);
                    setPaymentSlipError("");
                  }}
                  className={`p-4 rounded-2xl border text-left flex flex-col justify-between h-24 transition-all cursor-pointer ${
                    paymentMethod === "COD"
                      ? "bg-[#faf8f5] border-[#b88e38] shadow-xs"
                      : "bg-white border-[#b88e38]/20 hover:border-[#b88e38]/40"
                  }`}
                >
                  <div className="flex justify-between items-center w-full">
                    <span className="text-xs font-bold text-[#1c1917]">Cash on Delivery (COD)</span>
                    <span className={`w-2.5 h-2.5 rounded-full ${paymentMethod === "COD" ? "bg-[#b88e38]" : "bg-[#d6cebf]"}`} />
                  </div>
                  <span className="text-[10px] text-[#57534e] font-light">Pay cash upon delivery directly at your doorstep.</span>
                </button>

                {/* EasyPaisa Option */}
                <button
                  type="button"
                  onClick={() => {
                    setPaymentMethod("EASYPAISA");
                    setPaymentSlipUrl(null);
                    setPaymentSlipError("");
                  }}
                  className={`p-4 rounded-2xl border text-left flex flex-col justify-between h-24 transition-all cursor-pointer ${
                    paymentMethod === "EASYPAISA"
                      ? "bg-[#faf8f5] border-[#b88e38] shadow-xs"
                      : "bg-white border-[#b88e38]/20 hover:border-[#b88e38]/40"
                  }`}
                >
                  <div className="flex justify-between items-center w-full">
                    <span className="text-xs font-bold text-[#1c1917] flex items-center gap-1.5">
                      <Wallet className="w-3.5 h-3.5 text-emerald-600" /> EasyPaisa
                    </span>
                    <span className={`w-2.5 h-2.5 rounded-full ${paymentMethod === "EASYPAISA" ? "bg-[#b88e38]" : "bg-[#d6cebf]"}`} />
                  </div>
                  <span className="text-[10px] text-[#57534e] font-light">Direct mobile transfer via EasyPaisa.</span>
                </button>

                {/* JazzCash Option */}
                <button
                  type="button"
                  onClick={() => {
                    setPaymentMethod("JAZZCASH");
                    setPaymentSlipUrl(null);
                    setPaymentSlipError("");
                  }}
                  className={`p-4 rounded-2xl border text-left flex flex-col justify-between h-24 transition-all cursor-pointer ${
                    paymentMethod === "JAZZCASH"
                      ? "bg-[#faf8f5] border-[#b88e38] shadow-xs"
                      : "bg-white border-[#b88e38]/20 hover:border-[#b88e38]/40"
                  }`}
                >
                  <div className="flex justify-between items-center w-full">
                    <span className="text-xs font-bold text-[#1c1917] flex items-center gap-1.5">
                      <Wallet className="w-3.5 h-3.5 text-amber-600" /> JazzCash
                    </span>
                    <span className={`w-2.5 h-2.5 rounded-full ${paymentMethod === "JAZZCASH" ? "bg-[#b88e38]" : "bg-[#d6cebf]"}`} />
                  </div>
                  <span className="text-[10px] text-[#57534e] font-light">Direct mobile transfer via JazzCash.</span>
                </button>

                {/* Bank Transfer Option */}
                <button
                  type="button"
                  onClick={() => {
                    setPaymentMethod("BANK");
                    setPaymentSlipUrl(null);
                    setPaymentSlipError("");
                  }}
                  className={`p-4 rounded-2xl border text-left flex flex-col justify-between h-24 transition-all cursor-pointer ${
                    paymentMethod === "BANK"
                      ? "bg-[#faf8f5] border-[#b88e38] shadow-xs"
                      : "bg-white border-[#b88e38]/20 hover:border-[#b88e38]/40"
                  }`}
                >
                  <div className="flex justify-between items-center w-full">
                    <span className="text-xs font-bold text-[#1c1917] flex items-center gap-1.5">
                      <Landmark className="w-3.5 h-3.5 text-[#8c671d]" /> Bank Transfer
                    </span>
                    <span className={`w-2.5 h-2.5 rounded-full ${paymentMethod === "BANK" ? "bg-[#b88e38]" : "bg-[#d6cebf]"}`} />
                  </div>
                  <span className="text-[10px] text-[#57534e] font-light">Online IBFT to Allied Bank (ABL).</span>
                </button>
              </div>

              {/* Digital transfer info and slip upload inputs */}
              {paymentMethod !== "COD" && (
                <div className="p-4 rounded-2xl border border-[#b88e38]/30 bg-[#faf8f5] space-y-4 animate-fadeIn text-left">
                  <div className="text-xs space-y-1.5">
                    <p className="font-bold text-[#8c671d] font-royal">Payment Account Details:</p>
                    <p className="text-[#57534e]">
                      Please transfer <strong className="text-[#1c1917]">Rs. {finalTotal.toLocaleString()}</strong> to the following account:
                    </p>
                    
                    {paymentMethod === "EASYPAISA" && (
                      <div className="p-3 bg-white border border-[#b88e38]/20 rounded-xl space-y-0.5 shadow-xs">
                        <span className="text-[9px] font-bold text-[#8c671d] uppercase">EasyPaisa Account</span>
                        <p className="font-bold text-sm text-[#1c1917]">{settings?.easyPaisaAccount || "03092184760"}</p>
                        <p className="text-[10px] text-[#78716c]">Account Title: Naeemi Fragrances</p>
                      </div>
                    )}

                    {paymentMethod === "JAZZCASH" && (
                      <div className="p-3 bg-white border border-[#b88e38]/20 rounded-xl space-y-0.5 shadow-xs">
                        <span className="text-[9px] font-bold text-[#8c671d] uppercase">JazzCash Account</span>
                        <p className="font-bold text-sm text-[#1c1917]">0309-2184760</p>
                        <p className="text-[10px] text-[#78716c]">Account Title: Naeemi Fragrances</p>
                      </div>
                    )}

                    {paymentMethod === "BANK" && (
                      <div className="p-3 bg-white border border-[#b88e38]/20 rounded-xl space-y-0.5 shadow-xs">
                        <span className="text-[9px] font-bold text-[#8c671d] uppercase">Allied Bank Limited (ABL)</span>
                        <p className="font-bold text-sm text-[#1c1917]">Account #: 0110002030405</p>
                        <p className="text-[10px] text-[#78716c]">Title: Naeemi Fragrance | Branch: 0546</p>
                      </div>
                    )}

                    <p className="text-[10px] text-[#57534e] pt-1 font-light">
                      After transfer, attach your transaction screenshot below for verification:
                    </p>
                  </div>

                  <div className="space-y-1.5 border-t border-[#b88e38]/15 pt-3">
                    <label className="text-[10px] font-bold text-[#78716c] uppercase tracking-wider block font-royal">
                      Upload Receipt Slip
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleSlipUpload}
                      className="w-full text-xs text-[#57534e] file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-[10px] file:font-semibold file:bg-[#b88e38] file:text-white file:cursor-pointer hover:file:bg-[#9d7729]"
                      required
                    />
                    {uploadingSlip && (
                      <p className="text-[10px] text-[#8c671d] animate-pulse">Uploading receipt...</p>
                    )}
                    {paymentSlipUrl && (
                      <p className="text-[10px] text-emerald-700 flex items-center gap-1 font-semibold">
                        Receipt linked successfully.
                      </p>
                    )}
                    {paymentSlipError && (
                      <p className="text-[10px] text-rose-600" role="alert">{paymentSlipError}</p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* 5. Order Notes */}
            <div className="p-6 rounded-3xl bg-white border border-[#b88e38]/20 space-y-3 shadow-sm text-left">
              <h3 className="font-royal font-bold text-xs uppercase tracking-widest text-[#8c671d] flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#faf8f5] border border-[#b88e38]/40 text-[#8c671d] text-[10px] font-bold flex items-center justify-center">
                  5
                </span>
                Order Notes (Optional)
              </h3>
              
              <textarea
                rows={2}
                placeholder="e.g. Call before delivery, leave with neighbor, preferred delivery timing..."
                value={orderNotes}
                onChange={(e) => setOrderNotes(e.target.value)}
                className="w-full px-4 py-2.5 text-xs bg-[#faf8f5] border border-[#b88e38]/30 rounded-xl text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38] resize-none"
              />
            </div>

          </form>

          {/* RIGHT COLUMN: Order summary, coupons, total calculations */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-6 sm:p-7 rounded-3xl bg-white border border-[#b88e38]/30 space-y-5 shadow-lg text-left">
              <h3 className="font-royal font-bold text-sm text-[#1c1917] uppercase tracking-widest border-b border-[#b88e38]/15 pb-3">
                Order Summary
              </h3>

              {/* Items List */}
              <div className="divide-y divide-[#b88e38]/15 max-h-64 overflow-y-auto pr-1 space-y-2">
                {cart.map((item) => (
                  <div key={item.product.id} className="pt-2 pb-1 flex gap-3.5 items-center">
                    <div className="w-13 h-15 rounded-xl border border-[#b88e38]/15 shrink-0 overflow-hidden bg-[#faf8f5] flex items-center justify-center relative shadow-xs">
                      <Image
                        src={item.product.imageUrl || "/heroimg.webp"}
                        alt={item.product.name}
                        fill
                        sizes="52px"
                        unoptimized={Boolean(item.product.imageUrl?.startsWith("data:"))}
                        className="object-contain p-1"
                      />
                    </div>
                    
                    <div className="flex-grow min-w-0 text-left">
                      <h4 className="font-serif font-bold text-[#1c1917] text-xs truncate">{item.product.name}</h4>
                      <p className="text-[10px] text-[#78716c]">
                        {item.product.volume || "50ml"} • Qty {item.quantity}
                      </p>
                    </div>

                    <span className="text-xs font-semibold text-[#8c671d] shrink-0">
                      Rs. {(item.product.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              {/* Voucher Code Panel */}
              <form onSubmit={handleApplyCoupon} className="pt-3 border-t border-[#b88e38]/15 space-y-2">
                <label className="text-[10px] font-bold text-[#8c671d] uppercase tracking-wider block font-royal flex items-center gap-1.5">
                  <Ticket className="w-3.5 h-3.5 text-[#b88e38]" />
                  Discount / Promo Code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="e.g. NAEEMI10"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-1 px-3.5 py-2.5 text-xs bg-[#faf8f5] border border-[#b88e38]/30 rounded-xl text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38] uppercase font-semibold"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 gold-btn-outline font-semibold text-xs rounded-xl transition-all cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {couponMessage && (
                  <p className={`text-[10px] font-medium ${couponError ? "text-rose-600" : "text-[#8c671d]"}`}>
                    {couponMessage}
                  </p>
                )}
              </form>

              {/* Calculations breakdown */}
              <div className="pt-3 border-t border-[#b88e38]/15 space-y-2.5 text-xs text-[#57534e]">
                <div className="flex justify-between items-center">
                  <span>Cart Subtotal</span>
                  <span className="text-[#1c1917] font-semibold">Rs. {cartTotal.toLocaleString()}</span>
                </div>
                
                {appliedDiscount > 0 && (
                  <div className="flex justify-between items-center text-[#8c671d] font-semibold">
                    <span>Discount Voucher ({appliedDiscount}%)</span>
                    <span>- Rs. {discountAmount.toLocaleString()}</span>
                  </div>
                )}

                <div className="flex justify-between items-center">
                  <span>Shipping</span>
                  <span className="text-[#1c1917] font-semibold">
                    {shippingFee === 0 ? "Free Delivery (Over Rs. 6,000)" : `Rs. ${shippingFee}`}
                  </span>
                </div>

                <div className="border-t border-[#b88e38]/20 pt-3 flex justify-between items-center text-[#1c1917]">
                  <span className="font-royal text-sm uppercase tracking-wider font-bold">
                    Total Amount
                  </span>
                  <span className="text-xl font-bold text-[#1c1917]">
                    Rs. {finalTotal.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  form="checkout-form"
                  disabled={checkoutLoading || uploadingSlip}
                  className="w-full py-4 rounded-xl gold-btn font-bold text-xs tracking-wider uppercase shadow-md cursor-pointer flex items-center justify-center gap-2 text-white disabled:opacity-50"
                >
                  {checkoutLoading ? (
                    <>
                      <Loader className="w-4 h-4 animate-spin text-white" />
                      <span>Placing Order...</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-3.5 h-3.5 text-white" />
                      <span>Place Order</span>
                    </>
                  )}
                </button>
              </div>

              {/* Trust statement */}
              <div className="flex items-center gap-2 justify-center text-[10px] text-[#78716c] uppercase tracking-wider pt-1">
                <ShieldCheck className="w-4 h-4 text-[#8c671d]" />
                <span>100% Safe & Secure Checkout</span>
              </div>
            </div>
            
          </div>
          
        </div>
      )}
    </div>
  );
}
