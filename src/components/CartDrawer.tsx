"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useCart } from "../context/CartContext";
import { useAdmin } from "../context/AdminContext";
import { useRouter } from "next/navigation";
import { X, Trash2, ShoppingBag, ShieldCheck, Plus, Minus, ArrowRight } from "lucide-react";

export const CartDrawer: React.FC = () => {
  const router = useRouter();
  const { isCartOpen, setIsCartOpen, cart, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();
  const { placeOrder } = useAdmin();

  // Quick checkout state inside drawer if needed
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderId, setOrderId] = useState("");

  if (!isCartOpen) return null;

  const shippingFee = cartTotal > 6000 ? 0 : 250;
  const finalTotal = cartTotal + shippingFee;

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !address.trim() || cart.length === 0) return;

    const orderItems = cart.map((item) => ({
      perfumeId: item.product.id.includes("-") ? item.product.id.split("-")[0] : item.product.id,
      name: item.product.name,
      quantity: item.quantity,
      price: item.product.price,
      volume: item.product.volume || item.product.variants?.[0]?.volume || "50ml",
    }));

    setCheckoutLoading(true);
    setCheckoutError("");

    const result = await placeOrder(name.trim(), "", phone.trim(), address.trim(), orderItems, finalTotal, null);
    setCheckoutLoading(false);

    if (result.success) {
      setOrderId(result.orderId || "");
      setOrderSuccess(true);
      clearCart();
      setIsCheckingOut(false);
      setName("");
      setPhone("");
      setAddress("");
    } else {
      setCheckoutError(result.error || "Failed to place order. Please try again.");
    }
  };

  const handleClose = () => {
    setIsCartOpen(false);
    setOrderSuccess(false);
    setIsCheckingOut(false);
    setCheckoutError("");
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300"
        onClick={handleClose}
      />

      {/* Luxury Drawer Panel */}
      <div className="relative w-full max-w-md h-full bg-[#faf8f5] border-l border-[#b88e38]/25 flex flex-col shadow-[0_0_50px_rgba(0,0,0,0.15)] z-10 text-[#1c1917] animate-fadeIn">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#b88e38]/15 bg-white">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#faf8f5] border border-[#b88e38]/30 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4 text-[#8c671d]" />
            </div>
            <div>
              <h2 className="font-royal font-bold text-sm text-[#1c1917] tracking-wider">
                Shopping Cart
              </h2>
              <span className="text-[10px] text-[#78716c] tracking-wider uppercase">
                {cart.length} {cart.length === 1 ? "Item" : "Items"}
              </span>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-2 rounded-full hover:bg-black/5 text-[#78716c] hover:text-[#1c1917] transition-colors cursor-pointer"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {orderSuccess ? (
            <div className="flex flex-col items-center justify-center text-center h-full space-y-4 p-6">
              <div className="w-16 h-16 rounded-full bg-white border border-[#b88e38]/40 flex items-center justify-center text-[#8c671d] shadow-[0_4px_20px_rgba(184,142,56,0.15)]">
                <ShieldCheck className="w-9 h-9" />
              </div>
              <h3 className="font-royal text-xl font-bold text-[#1c1917] tracking-wide">
                Order Confirmed!
              </h3>
              <p className="text-[#57534e] text-xs leading-relaxed max-w-xs font-light">
                Thank you for your order. Your order number is <span className="font-semibold text-[#8c671d]">{orderId}</span>. We will dispatch your parcel shortly.
              </p>
              <p className="text-xs text-[#8c671d] font-serif italic">
                "Naeemi Naam Hai Mohabbat Ka"
              </p>
              <button
                onClick={handleClose}
                className="mt-4 px-6 py-3 rounded-xl gold-btn w-full font-semibold text-xs tracking-wider cursor-pointer text-white"
              >
                Continue Shopping
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center h-full space-y-4 text-[#78716c]">
              <div className="w-16 h-16 rounded-full bg-white border border-[#b88e38]/20 flex items-center justify-center shadow-xs">
                <ShoppingBag className="w-7 h-7 text-[#b88e38] stroke-[1.2]" />
              </div>
              <div className="space-y-1">
                <p className="font-royal text-sm font-semibold text-[#1c1917] tracking-wider">
                  Your Cart is Empty
                </p>
                <p className="text-xs font-light text-[#57534e]">
                  Explore our collection of authentic attars and long-lasting perfumes.
                </p>
              </div>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  router.push("/shop");
                }}
                className="px-6 py-2.5 rounded-xl border border-[#b88e38]/40 text-[#8c671d] hover:bg-[#b88e38]/10 text-xs font-medium tracking-wider uppercase transition-all cursor-pointer"
              >
                Browse Fragrances
              </button>
            </div>
          ) : isCheckingOut ? (
            /* Quick Drawer Checkout Form */
            <form onSubmit={handleCheckout} className="space-y-4 animate-fadeIn">
              <div className="bg-white border border-[#b88e38]/25 p-3.5 rounded-xl flex items-start gap-2.5 shadow-xs">
                <ShieldCheck className="w-5 h-5 text-[#8c671d] shrink-0 mt-0.5" />
                <div className="text-xs text-[#57534e]">
                  <span className="font-semibold text-[#1c1917]">Cash on Delivery.</span> Total payable:{" "}
                  <strong className="text-[#8c671d]">Rs. {finalTotal.toLocaleString()}</strong>{" "}
                  {shippingFee === 0 ? "(Free Delivery)" : "(incl. Rs. 250 shipping)"}.
                </div>
              </div>

              {checkoutError && (
                <div className="p-3 bg-rose-50 border border-rose-300 text-rose-800 text-xs rounded-xl text-center">
                  {checkoutError}
                </div>
              )}

              <div className="space-y-1">
                <label className="text-[11px] uppercase tracking-wider font-semibold text-[#57534e] block">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Tariq Mehmood"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#b88e38]/30 rounded-xl text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] uppercase tracking-wider font-semibold text-[#57534e] block">
                  WhatsApp / Phone Number
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 0300 1234567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#b88e38]/30 rounded-xl text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] uppercase tracking-wider font-semibold text-[#57534e] block">
                  Complete Delivery Address & City
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="House/Plot number, Street, Area, City"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#b88e38]/30 rounded-xl text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38] resize-none"
                />
              </div>

              <div className="pt-2 border-t border-[#b88e38]/15 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsCheckingOut(false)}
                  className="flex-1 py-2.5 rounded-xl border border-[#b88e38]/30 text-[#57534e] hover:text-[#1c1917] font-medium text-xs transition-colors cursor-pointer"
                >
                  Review Cart
                </button>
                <button
                  type="submit"
                  disabled={checkoutLoading}
                  className="flex-1 py-2.5 rounded-xl gold-btn font-semibold text-xs text-white cursor-pointer disabled:opacity-60"
                >
                  {checkoutLoading ? "Placing Order..." : "Confirm Order"}
                </button>
              </div>
            </form>
          ) : (
            /* Items List */
            <div className="space-y-3">
              {cart.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-3.5 p-3.5 bg-white border border-[#b88e38]/20 rounded-2xl relative shadow-xs"
                >
                  {/* Product Thumbnail */}
                  <div className="w-16 h-18 rounded-xl shrink-0 border border-[#b88e38]/15 overflow-hidden relative flex items-center justify-center bg-[#faf8f5]">
                    {item.product.imageUrl && item.product.imageUrl.startsWith("linear-gradient") ? (
                      <div className="absolute inset-0" style={{ background: item.product.imageUrl }} />
                    ) : (
                      <Image
                        src={item.product.imageUrl || "/heroimg.webp"}
                        alt={item.product.name}
                        fill
                        sizes="64px"
                        unoptimized={Boolean(item.product.imageUrl?.startsWith("data:"))}
                        className="object-contain p-1"
                      />
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-serif font-bold text-[#1c1917] text-sm truncate">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-[#78716c] hover:text-rose-600 p-0.5 transition-colors cursor-pointer"
                          aria-label={`Remove ${item.product.name}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[10px] text-[#78716c]">
                        {item.product.volume || "50ml"} • {item.product.type || "Extrait de Parfum"}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#b88e38]/15">
                      <div className="flex items-center border border-[#b88e38]/25 rounded-lg bg-[#faf8f5]">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="px-2 py-1 hover:bg-[#b88e38]/10 text-[#78716c] hover:text-[#1c1917] transition-colors cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-semibold text-[#1c1917] min-w-[20px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="px-2 py-1 hover:bg-[#b88e38]/10 text-[#78716c] hover:text-[#1c1917] transition-colors cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-semibold text-xs text-[#8c671d]">
                        Rs. {(item.product.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Area */}
        {!orderSuccess && cart.length > 0 && !isCheckingOut && (
          <div className="p-5 border-t border-[#b88e38]/15 bg-white space-y-4">
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs text-[#78716c]">
                <span>Shipping</span>
                <span className="text-[#8c671d] font-medium">
                  {cartTotal > 6000 ? "Free Delivery" : "Rs. 250 (Free over Rs. 6,000)"}
                </span>
              </div>
              <div className="flex justify-between items-center text-[#1c1917]">
                <span className="font-royal text-xs uppercase tracking-widest text-[#78716c]">
                  Subtotal
                </span>
                <span className="text-lg font-bold text-[#1c1917]">
                  Rs. {cartTotal.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  router.push("/checkout");
                }}
                className="w-full py-3.5 rounded-xl gold-btn font-semibold text-xs flex items-center justify-center gap-2 shadow-md cursor-pointer text-white"
              >
                <span>Proceed To Checkout</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>

              <button
                onClick={() => setIsCheckingOut(true)}
                className="w-full py-2.5 rounded-xl border border-[#b88e38]/30 hover:border-[#b88e38] text-[#57534e] hover:text-[#1c1917] text-xs font-medium transition-colors cursor-pointer"
              >
                Quick Checkout
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
