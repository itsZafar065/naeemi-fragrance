"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCustomer } from "@/context/CustomerContext";
import { getPusherClient } from "@/lib/pusher";
import { 
  User, 
  ShoppingBag, 
  LogOut, 
  Edit2, 
  Lock, 
  Calendar, 
  CheckCircle2, 
  Loader,
  Shield,
  Truck,
  RotateCcw
} from "lucide-react";

interface OrderItem {
  perfumeId: string;
  name: string;
  price: number;
  quantity: number;
}

interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  items: OrderItem[];
  totalAmount: number;
  status: string;
  date: string;
}

export default function CustomerProfilePage() {
  const { 
    customer, 
    loading, 
    login, 
    signup, 
    logout, 
    updateProfile, 
    verifySignup, 
    sendOtp, 
    resetPassword 
  } = useCustomer();
  
  // View state for auth: login | signup | otp_verification | forgot_password
  const [authView, setAuthView] = useState<"login" | "signup" | "otp_verification" | "forgot_password">("login");
  const [authTab, setAuthTab] = useState<"login" | "signup">("login");
  
  // Auth Form inputs
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [authError, setAuthError] = useState("");
  const [authSuccess, setAuthSuccess] = useState("");
  const [formSubmitting, setFormSubmitting] = useState(false);

  // OTP Verification states
  const [otpCode, setOtpCode] = useState("");
  const [verificationEmail, setVerificationEmail] = useState("");
  const [resendTimer, setResendTimer] = useState(0);
  const [resendLoading, setResendLoading] = useState(false);

  // Forgot password flow states
  const [forgotStep, setForgotStep] = useState<"request" | "verify">("request");
  const [newPassword, setNewPassword] = useState("");

  // Profile Edit inputs
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editAddress, setEditAddress] = useState("");
  const [editError, setEditError] = useState("");
  const [editSuccess, setEditSuccess] = useState("");
  const [editSubmitting, setEditSubmitting] = useState(false);
  const [accountActionMessage, setAccountActionMessage] = useState("");

  // Orders state
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  // Countdown timer for OTP Resend
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerSystemNotification = useCallback((orderId: string, status: string) => {
    // Show local custom web app toast overlay
    setToastMessage(`Order #${orderId} status has been updated to '${status}'!`);
    setTimeout(() => setToastMessage(null), 8000);

    // Trigger native OS system notification bar alert
    if (typeof window !== "undefined" && "Notification" in window && Notification.permission === "granted") {
      const title = `Naeemi Fragrance Order Update`;
      const options = {
        body: `Order #${orderId} status has been updated to '${status}'!`,
        icon: "/logo.png",
        badge: "/logo.png",
        vibrate: [200, 100, 200],
        tag: `order-update-${orderId}`,
        renotify: true
      };

      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.ready.then((reg) => {
          reg.showNotification(title, options);
        }).catch(() => {
          new Notification(title, options);
        });
      } else {
        new Notification(title, options);
      }
    }
  }, []);

  const fetchOrders = useCallback(async (isPolling = false) => {
    try {
      if (!isPolling) setOrdersLoading(true);
      const response = await fetch("/api/customer/orders");
      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setOrders((prevOrders) => {
            if (isPolling && prevOrders.length > 0 && data.orders.length > 0) {
              data.orders.forEach((newOrd: any) => {
                const match = prevOrders.find((oldOrd) => oldOrd.id === newOrd.id);
                if (match && match.status !== newOrd.status) {
                  triggerSystemNotification(newOrd.id, newOrd.status);
                }
              });
            }
            return data.orders;
          });
        }
      }
    } catch (err) {
      console.error("Error loading customer orders.");
    } finally {
      if (!isPolling) setOrdersLoading(false);
    }
  }, [triggerSystemNotification]);

  // Sync edit profile fields when customer logs in or edits
  useEffect(() => {
    if (customer) {
      setEditName(customer.name);
      setEditPhone(customer.phone);
      setEditAddress(customer.address);
      fetchOrders();
    }
  }, [customer, fetchOrders]);

  // Pusher real-time updates and polling fallback subscription hook for order status changes
  useEffect(() => {
    if (!customer) return;

    const pusher = getPusherClient();
    if (pusher) {
      const channel = pusher.subscribe("naeemi-channel");

      channel.bind("order-status-updated", (data: { orderId: string; status: string }) => {
        setOrders((prevOrders) => {
          return prevOrders.map((ord) => {
            if (ord.id === data.orderId && ord.status !== data.status) {
              triggerSystemNotification(data.orderId, data.status);
              return { ...ord, status: data.status as any };
            }
            return ord;
          });
        });
      });

      return () => {
        channel.unbind_all();
        pusher.unsubscribe("naeemi-channel");
      };
    } else {
      const interval = setInterval(() => {
        fetchOrders(true);
      }, 10000);
      return () => clearInterval(interval);
    }
  }, [customer, fetchOrders, triggerSystemNotification]);

  const handleDeleteAccount = async () => {
    if (!confirm("Warning: Are you sure you want to permanently delete your account? All your personal records will be removed. This action is irreversible.")) {
      return;
    }
    try {
      const res = await fetch("/api/customer/auth", {
        method: "DELETE",
      });
      if (res.ok) {
        setAccountActionMessage("Your account has been permanently deleted. Redirecting you to home.");
        window.location.href = "/";
      } else {
        const data = await res.json();
        setAccountActionMessage(data.error || "Failed to delete account.");
      }
    } catch (err) {
      setAccountActionMessage("An error occurred. Please try again.");
    }
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthSuccess("");
    setFormSubmitting(true);

    if (authTab === "login") {
      const res = await login(email, password);
      if (res.success) {
        if (res.needsVerification) {
          setVerificationEmail(res.email || email);
          setAuthView("otp_verification");
          setResendTimer(60);
          setAuthSuccess("Your email is not verified yet. We have sent a new verification code.");
        } else {
          setAuthSuccess("Successfully logged in!");
          setEmail("");
          setPassword("");
        }
      } else {
        setAuthError(res.error || "Invalid credentials.");
      }
    } else {
      const res = await signup(name, email, password, phone, address);
      if (res.success) {
        if (res.needsVerification) {
          setVerificationEmail(res.email || email);
          setAuthView("otp_verification");
          setResendTimer(60);
          setAuthSuccess("Account successfully registered! Please verify your email address.");
        } else {
          setAuthSuccess("Account successfully registered!");
        }
      } else {
        setAuthError(res.error || "Registration failed.");
      }
    }
    setFormSubmitting(false);
  };

  const handleOtpVerifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthSuccess("");
    setFormSubmitting(true);

    const res = await verifySignup(verificationEmail, otpCode);
    if (res.success) {
      setAuthSuccess("Email verified successfully! Welcome to Naeemi Fragrances.");
      setEmail("");
      setPassword("");
      setName("");
      setPhone("");
      setAddress("");
      setOtpCode("");
      setAuthView("login");
    } else {
      setAuthError(res.error || "Verification failed. Please check the code.");
    }
    setFormSubmitting(false);
  };

  const handleResendOtp = async () => {
    if (resendTimer > 0) return;
    setAuthError("");
    setAuthSuccess("");
    setResendLoading(true);

    const res = await sendOtp(verificationEmail, "email_verification");
    if (res.success) {
      setAuthSuccess("A fresh verification code has been sent to your email.");
      setResendTimer(60);
    } else {
      setAuthError(res.error || "Failed to resend code.");
    }
    setResendLoading(false);
  };

  const handleForgotPasswordRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthSuccess("");
    setFormSubmitting(true);

    const res = await sendOtp(email, "forgot_password");
    if (res.success) {
      setAuthSuccess("Password reset code sent to your email.");
      setVerificationEmail(email);
      setForgotStep("verify");
      setResendTimer(60);
    } else {
      setAuthError(res.error || "Failed to send reset code.");
    }
    setFormSubmitting(false);
  };

  const handleForgotPasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthSuccess("");
    setFormSubmitting(true);

    const res = await resetPassword(verificationEmail, otpCode, newPassword);
    if (res.success) {
      setAuthSuccess("Password reset successfully! Please login with your new password.");
      setAuthView("login");
      setForgotStep("request");
      setOtpCode("");
      setNewPassword("");
      setPassword("");
    } else {
      setAuthError(res.error || "Reset failed. Please check the inputs.");
    }
    setFormSubmitting(false);
  };

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setEditError("");
    setEditSuccess("");
    setEditSubmitting(true);

    const res = await updateProfile(editName, editPhone, editAddress);
    if (res.success) {
      setEditSuccess("Profile updated successfully!");
      setIsEditing(false);
    } else {
      setEditError(res.error || "Update failed.");
    }
    setEditSubmitting(false);
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status.toLowerCase()) {
      case "pending":
        return "bg-amber-100 text-amber-800 border-amber-200/50";
      case "completed":
        return "bg-emerald-100 text-emerald-800 border-emerald-200/50";
      case "shipped":
        return "bg-blue-100 text-blue-800 border-blue-200/50";
      case "cancelled":
        return "bg-rose-100 text-rose-800 border-rose-200/50";
      default:
        return "bg-stone-100 text-stone-700 border-stone-200/50";
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-6 md:py-10 px-4 md:px-6 text-[#1c1917] animate-fadeIn">
      {toastMessage && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-[#1c1917] border border-[#b88e38] text-[#faf8f5] font-bold text-xs py-3 px-6 rounded-full shadow-2xl flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span>{toastMessage}</span>
        </div>
      )}
      {loading ? (
        <div className="luxury-panel p-16 rounded-[32px] flex flex-col items-center justify-center space-y-4">
          <Loader className="w-8 h-8 text-[#b88e38] animate-spin" />
          <p className="text-xs text-[#78716c] font-royal font-bold uppercase tracking-widest">Loading account...</p>
        </div>
      ) : customer ? (
        // ==========================================
        // --- CUSTOMER IS LOGGED IN (DASHBOARD) ---
        // ==========================================
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: VIP Profile Card & Shipping Details (col-span-5) */}
          <div className="lg:col-span-5 space-y-6">
            {/* VIP Card */}
            <div className="luxury-panel p-6 rounded-[28px] flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#faf8f5] border border-[#b88e38]/35 flex items-center justify-center text-[#8c671d] shadow-inner shrink-0">
                  <User className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <h2 className="font-royal font-bold text-[#1c1917] text-base leading-tight tracking-wide">{customer.name}</h2>
                  <span className="text-[9px] bg-[#b88e38]/10 border border-[#b88e38]/25 text-[#8c671d] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-widest block w-fit font-royal">
                    Naeemi Member
                  </span>
                </div>
              </div>
              <button 
                onClick={() => logout()}
                className="p-2.5 rounded-xl bg-[#faf8f5] hover:bg-rose-50 text-[#57534e] hover:text-rose-700 transition-colors flex items-center gap-1.5 text-xs font-bold border border-[#b88e38]/20 hover:border-rose-300 cursor-pointer"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>

            {/* Shipping Details form */}
            <div className="luxury-panel p-6 rounded-[28px] space-y-4">
              <div className="flex items-center justify-between border-b border-[#b88e38]/15 pb-3">
                <h3 className="font-royal font-bold text-xs text-[#1c1917] uppercase tracking-widest flex items-center gap-2">
                  <User className="w-4 h-4 text-[#8c671d]" />
                  Delivery Details
                </h3>
                {!isEditing && (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="text-[11px] font-bold text-[#8c671d] hover:text-[#b88e38] flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <Edit2 className="w-3.5 h-3.5" /> Edit Profile
                  </button>
                )}
              </div>

              {editError && (
                <div className="bg-rose-50 text-rose-800 text-[11px] font-medium p-3 rounded-xl border border-rose-200 text-center">
                  {editError}
                </div>
              )}
              {editSuccess && (
                <div className="bg-emerald-50 text-emerald-800 text-[11px] font-medium p-3 rounded-xl border border-emerald-200 text-center">
                  {editSuccess}
                </div>
              )}

              {isEditing ? (
                <form onSubmit={handleProfileUpdate} className="space-y-3.5">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-[#78716c] block font-royal">Full Name</label>
                    <input
                      type="text"
                      required
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full px-4 py-2.5 bg-[#faf8f5] border border-[#b88e38]/30 rounded-xl text-xs font-medium text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38] transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-[#78716c] block font-royal">Phone Number</label>
                    <input
                      type="text"
                      required
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      className="w-full px-4 py-2.5 bg-[#faf8f5] border border-[#b88e38]/30 rounded-xl text-xs font-medium text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38] transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-[#78716c] block font-royal">Default Shipping Address</label>
                    <textarea
                      required
                      value={editAddress}
                      onChange={(e) => setEditAddress(e.target.value)}
                      className="w-full px-4 py-2.5 bg-[#faf8f5] border border-[#b88e38]/30 rounded-xl text-xs font-medium text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38] min-h-[70px] leading-relaxed transition-all"
                    />
                  </div>
                  <div className="flex gap-2.5 pt-2">
                    <button
                      type="submit"
                      disabled={editSubmitting}
                      className="flex-1 gold-btn py-2.5 rounded-xl text-xs font-semibold cursor-pointer disabled:opacity-50"
                    >
                      {editSubmitting ? "Saving..." : "Save Changes"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsEditing(false);
                        setEditName(customer.name);
                        setEditPhone(customer.phone);
                        setEditAddress(customer.address);
                      }}
                      className="px-4 py-2.5 rounded-xl border border-[#b88e38]/30 bg-[#faf8f5] hover:bg-[#f5efe6] text-[#57534e] text-xs font-bold cursor-pointer transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-3.5 text-xs">
                  <div className="grid grid-cols-3 border-b border-[#b88e38]/15 pb-2.5">
                    <span className="text-[#78716c] font-semibold">Email</span>
                    <span className="col-span-2 font-bold text-[#1c1917]">{customer.email}</span>
                  </div>
                  <div className="grid grid-cols-3 border-b border-[#b88e38]/15 pb-2.5">
                    <span className="text-[#78716c] font-semibold">Phone</span>
                    <span className="col-span-2 font-bold text-[#1c1917]">{customer.phone || "Not provided"}</span>
                  </div>
                  <div className="grid grid-cols-3">
                    <span className="text-[#78716c] font-semibold text-left">Address</span>
                    <span className="col-span-2 font-medium text-[#292524] leading-relaxed">{customer.address || "No address saved. Add one to speed up checkout!"}</span>
                  </div>
                </div>
              )}

              {!isEditing && (
                <>
                  {accountActionMessage && (
                    <div className="text-[11px] font-semibold text-rose-800 bg-rose-50 border border-rose-200 p-3 rounded-xl" role="alert">
                      {accountActionMessage}
                    </div>
                  )}
                  <div className="border-t border-[#b88e38]/15 pt-4 flex justify-between items-center text-[10px]">
                    <span className="text-[#78716c] font-semibold">Security Settings</span>
                    <button
                      onClick={handleDeleteAccount}
                      className="font-bold text-rose-600 hover:text-rose-700 hover:underline cursor-pointer"
                    >
                      Delete Account Permanently
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: Order History & Tracking list (col-span-7) */}
          <div className="lg:col-span-7 luxury-panel p-6 rounded-[28px] space-y-4 min-h-[450px]">
            <h3 className="font-royal font-bold text-xs text-[#1c1917] uppercase tracking-widest flex items-center gap-2 border-b border-[#b88e38]/15 pb-3">
              <ShoppingBag className="w-4 h-4 text-[#8c671d]" />
              Order History
            </h3>

            {ordersLoading ? (
              <div className="py-20 text-center space-y-2 flex flex-col items-center">
                <Loader className="w-7 h-7 text-[#b88e38] animate-spin" />
                <span className="text-[11px] text-[#78716c] uppercase font-royal font-bold tracking-wider">Loading orders...</span>
              </div>
            ) : orders.length === 0 ? (
              <div className="py-20 text-center text-[#78716c] text-xs leading-relaxed space-y-3">
                <p>No orders placed on this account yet.</p>
                <Link href="/shop" className="text-xs font-semibold gold-btn inline-block px-5 py-2.5 rounded-xl">
                  Browse Fragrances
                </Link>
              </div>
            ) : (
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
                {orders.map((order) => (
                  <div 
                    key={order.id} 
                    className="p-4 bg-[#faf8f5] border border-[#b88e38]/20 rounded-2xl space-y-3 hover:border-[#b88e38]/40 transition-all text-xs"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="font-royal font-bold text-[#8c671d] text-sm block">{order.id}</span>
                        <span className="text-[10px] text-[#78716c] flex items-center gap-1 mt-0.5 font-medium">
                          <Calendar className="w-3.5 h-3.5" /> {order.date}
                        </span>
                      </div>
                      <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full border ${getStatusBadgeClass(order.status)}`}>
                        {order.status}
                      </span>
                    </div>

                    <div className="border-t border-[#b88e38]/15 pt-2.5 text-[11px] text-[#57534e] space-y-1.5">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between font-semibold">
                          <span>{item.name} <strong className="text-[#78716c] font-bold ml-1">x{item.quantity}</strong></span>
                          <span>Rs. {(item.price * item.quantity).toLocaleString()}</span>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-[#b88e38]/15 pt-2 flex justify-between items-center font-bold text-[#1c1917]">
                      <span>Total Amount:</span>
                      <span className="text-sm text-[#1c1917]">Rs. {order.totalAmount.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        // ==========================================
        // --- CUSTOMER NOT LOGGED IN (AUTH SCREEN) ---
        // ==========================================
        <div className="grid grid-cols-1 md:grid-cols-12 rounded-[32px] overflow-hidden border border-[#b88e38]/25 bg-white shadow-[0_12px_40px_rgba(157,119,41,0.08)] min-h-[580px] max-w-5xl mx-auto items-stretch">
          
          {/* LEFT SIDE: Dynamic Forms (col-span-12 on Mobile, col-span-6 on Desktop) */}
          <div className="md:col-span-6 p-6 sm:p-10 flex flex-col justify-center space-y-5 bg-white">
            
            {/* Mobile Header Brand Area (Only visible on mobile - Premium & Theme-matching) */}
            <div className="block md:hidden text-center space-y-2.5 mb-2 animate-fadeIn">
              <div className="w-20 h-20 mx-auto rounded-full overflow-hidden bg-[#faf8f5] border border-[#b88e38]/40 flex items-center justify-center p-0.5 shadow-md">
                <Image src="/logo.svg" width={76} height={76} className="w-full h-full object-cover" alt="Naeemi Fragrance logo" />
              </div>
              <div className="space-y-1 select-none">
                <h2 className="font-royal text-lg font-bold text-[#1c1917] tracking-[0.18em] uppercase leading-none">
                  NAEEMI FRAGRANCE
                </h2>
                <p className="text-[9px] text-[#8c671d] font-bold uppercase tracking-[0.2em] leading-none mt-1">
                  Naeemi Naam Hai Mohabbat Ka
                </p>
              </div>
            </div>

            {/* Desktop Brand Header Label */}
            <div className="hidden md:block space-y-1 border-b border-[#b88e38]/15 pb-4">
              <h2 className="font-royal font-bold text-[#1c1917] text-2xl tracking-wider uppercase">My Account</h2>
              <p className="text-xs text-[#57534e] font-light">Log in or create an account to view and track your orders.</p>
            </div>

            {authError && (
              <div className="bg-rose-50 text-rose-800 text-[11px] font-semibold p-3.5 rounded-xl border border-rose-200 text-center animate-fadeIn">
                {authError}
              </div>
            )}
            {authSuccess && (
              <div className="bg-emerald-50 text-emerald-800 text-[11px] font-semibold p-3.5 rounded-xl border border-emerald-200 text-center animate-fadeIn">
                {authSuccess}
              </div>
            )}

            {authView === "otp_verification" ? (
              // OTP VERIFICATION VIEW
              <form onSubmit={handleOtpVerifySubmit} className="space-y-4">
                <div className="space-y-1 text-center">
                  <h3 className="font-royal font-bold text-[#1c1917] text-base uppercase tracking-wider">Verify Your Email</h3>
                  <p className="text-xs text-[#57534e] leading-relaxed">
                    We sent a 6-digit verification code to <span className="font-bold text-[#1c1917]">{verificationEmail}</span>. Enter it below to activate your account.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#78716c] block font-royal">6-Digit Verification Code *</label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    placeholder="000000"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
                    className="w-full px-4 py-2.5 bg-[#faf8f5] border border-[#b88e38]/30 rounded-xl text-center text-lg font-bold tracking-widest text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38] transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={formSubmitting}
                  className="w-full gold-btn py-3.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 mt-4 cursor-pointer disabled:opacity-50"
                >
                  {formSubmitting ? (
                    <Loader className="w-4 h-4 animate-spin text-white" />
                  ) : (
                    <>Verify & Login</>
                  )}
                </button>

                <div className="text-center pt-2">
                  <button
                    type="button"
                    disabled={resendTimer > 0 || resendLoading}
                    onClick={handleResendOtp}
                    className="text-xs text-[#8c671d] font-bold hover:text-[#b88e38] disabled:text-[#78716c] transition-all cursor-pointer"
                  >
                    {resendLoading && <Loader className="w-3.5 h-3.5 animate-spin inline mr-1" />}
                    {resendTimer > 0 ? `Resend Code in ${resendTimer}s` : "Resend Verification Code"}
                  </button>
                </div>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => { setAuthView("login"); setAuthError(""); setAuthSuccess(""); }}
                    className="text-[11px] text-[#78716c] font-bold hover:text-[#1c1917] underline transition-all cursor-pointer"
                  >
                    Back to Login
                  </button>
                </div>
              </form>
            ) : authView === "forgot_password" ? (
              // FORGOT PASSWORD VIEW
              forgotStep === "request" ? (
                <form onSubmit={handleForgotPasswordRequest} className="space-y-4">
                  <div className="space-y-1 text-center">
                    <h3 className="font-royal font-bold text-[#1c1917] text-base uppercase tracking-wider">Forgot Password</h3>
                    <p className="text-xs text-[#57534e] leading-relaxed">
                      Enter your email address and we will send you a code to reset your password.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-[#78716c] block font-royal">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 bg-[#faf8f5] border border-[#b88e38]/30 rounded-xl text-xs font-medium text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38] transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formSubmitting}
                    className="w-full gold-btn py-3.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 mt-4 cursor-pointer disabled:opacity-50"
                  >
                    {formSubmitting ? (
                      <Loader className="w-4 h-4 animate-spin text-white" />
                    ) : (
                      <>Send Reset OTP</>
                    )}
                  </button>

                  <div className="text-center pt-2">
                    <button
                      type="button"
                      onClick={() => { setAuthView("login"); setForgotStep("request"); setAuthError(""); setAuthSuccess(""); }}
                      className="text-xs text-[#78716c] font-bold hover:text-[#1c1917] underline transition-all cursor-pointer"
                    >
                      Back to Login
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleForgotPasswordReset} className="space-y-4">
                  <div className="space-y-1 text-center">
                    <h3 className="font-royal font-bold text-[#1c1917] text-base uppercase tracking-wider">Set New Password</h3>
                    <p className="text-xs text-[#57534e] leading-relaxed">
                      Enter the 6-digit OTP code sent to your email along with your new password.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-[#78716c] block font-royal">6-Digit Reset OTP *</label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      placeholder="000000"
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
                      className="w-full px-4 py-2.5 bg-[#faf8f5] border border-[#b88e38]/30 rounded-xl text-center text-lg font-bold tracking-widest text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38] transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-[#78716c] block font-royal">New Password *</label>
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full px-4 py-2.5 bg-[#faf8f5] border border-[#b88e38]/30 rounded-xl text-xs font-medium text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38] transition-all"
                    />
                    <p className="text-[10px] text-[#78716c] font-medium leading-normal mt-1">
                      Min 8 characters, must include an uppercase, lowercase, and a number.
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={formSubmitting}
                    className="w-full gold-btn py-3.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 mt-4 cursor-pointer disabled:opacity-50"
                  >
                    {formSubmitting ? (
                      <Loader className="w-4 h-4 animate-spin text-white" />
                    ) : (
                      <>Update Password</>
                    )}
                  </button>

                  <div className="text-center pt-2">
                    <button
                      type="button"
                      onClick={() => setForgotStep("request")}
                      className="text-xs text-[#78716c] font-bold hover:text-[#1c1917] underline transition-all cursor-pointer"
                    >
                      Resend Code / Change Email
                    </button>
                  </div>
                </form>
              )
            ) : (
              // DEFAULT VIEW: TABS SELECTOR & LOGIN/SIGNUP FORMS
              <>
                {/* Tab Selector */}
                <div className="flex bg-[#faf8f5] p-1.5 rounded-2xl border border-[#b88e38]/20">
                  <button
                    type="button"
                    onClick={() => { setAuthTab("login"); setAuthError(""); setAuthSuccess(""); }}
                    className={`flex-1 py-2.5 rounded-xl text-[11px] font-royal font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      authTab === "login"
                        ? "bg-white text-[#8c671d] shadow-xs border border-[#b88e38]/30"
                        : "text-[#78716c] hover:text-[#1c1917]"
                    }`}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => { setAuthTab("signup"); setAuthError(""); setAuthSuccess(""); }}
                    className={`flex-1 py-2.5 rounded-xl text-[11px] font-royal font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      authTab === "signup"
                        ? "bg-white text-[#8c671d] shadow-xs border border-[#b88e38]/30"
                        : "text-[#78716c] hover:text-[#1c1917]"
                    }`}
                  >
                    Create Account
                  </button>
                </div>

                <form onSubmit={handleAuthSubmit} className="space-y-4">
                  {authTab === "signup" && (
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-[#78716c] block font-royal">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Tariq Mehmood"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-2.5 bg-[#faf8f5] border border-[#b88e38]/30 rounded-xl text-xs font-medium text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38] transition-all"
                      />
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-[#78716c] block font-royal">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 bg-[#faf8f5] border border-[#b88e38]/30 rounded-xl text-xs font-medium text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38] transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-[#78716c] font-royal">Password *</label>
                      {authTab === "login" && (
                        <button
                          type="button"
                          onClick={() => { setAuthView("forgot_password"); setForgotStep("request"); setAuthError(""); setAuthSuccess(""); }}
                          className="text-[10px] font-bold text-[#8c671d] hover:text-[#b88e38] hover:underline cursor-pointer transition-colors"
                        >
                          Forgot Password?
                        </button>
                      )}
                    </div>
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-4 py-2.5 bg-[#faf8f5] border border-[#b88e38]/30 rounded-xl text-xs font-medium text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38] transition-all"
                    />
                    {authTab === "signup" && (
                      <p className="text-[10px] text-[#78716c] font-medium leading-normal mt-1">
                        Min 8 characters, must include an uppercase, lowercase, and a number.
                      </p>
                    )}
                  </div>

                  {authTab === "signup" && (
                    <>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-[#78716c] block font-royal">Phone Number *</label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. 0300 1234567"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full px-4 py-2.5 bg-[#faf8f5] border border-[#b88e38]/30 rounded-xl text-xs font-medium text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38] transition-all"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-[#78716c] block font-royal">Shipping Address (Optional)</label>
                        <textarea
                          placeholder="House, Street, Area, City..."
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          className="w-full px-4 py-2.5 bg-[#faf8f5] border border-[#b88e38]/30 rounded-xl text-xs font-medium text-[#1c1917] placeholder-[#78716c] focus:outline-none focus:border-[#b88e38] min-h-[60px] leading-relaxed transition-all resize-none"
                        />
                      </div>
                    </>
                  )}

                  <button
                    type="submit"
                    disabled={formSubmitting}
                    className="w-full gold-btn py-3.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 mt-4 cursor-pointer disabled:opacity-50"
                  >
                    {formSubmitting ? (
                      <Loader className="w-4 h-4 animate-spin text-white" />
                    ) : authTab === "login" ? (
                      <>
                        <Lock className="w-3.5 h-3.5" /> Sign In
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" /> Create Account
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>

          {/* RIGHT SIDE: Beautiful Luxury Brand Banner (Only visible on desktop) */}
          <div className="hidden md:flex md:col-span-6 relative overflow-hidden flex-col justify-between p-12 text-[#faf8f5] bg-[#1c1917] border-l border-[#b88e38]/20">
            {/* Background Image with elegant overlay */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-[4000ms] hover:scale-105"
              style={{ backgroundImage: `url('/heroimg.webp')` }}
            />
            <div className="absolute inset-0 bg-[#1c1917]/75 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#1c1917] via-[#1c1917]/50 to-[#8c671d]/25" />

            {/* Brand Logo & Tagline (Top) */}
            <div className="relative z-10 flex items-center gap-3.5">
              <div className="w-13 h-13 rounded-full overflow-hidden bg-[#faf8f5] border border-[#b88e38]/40 flex items-center justify-center p-0.5 shadow-[0_4px_16px_rgba(184,142,56,0.2)] shrink-0">
                <Image src="/logo.svg" width={52} height={52} className="w-full h-full object-cover" alt="Naeemi Fragrance logo" />
              </div>
              <div className="space-y-0.5">
                <h3 className="font-royal font-bold tracking-[0.18em] text-sm uppercase text-[#faf8f5]">NAEEMI FRAGRANCE</h3>
                <p className="text-[8px] font-bold text-[#c5a15a] uppercase tracking-[0.2em] leading-none">Naeemi Naam Hai Mohabbat Ka</p>
              </div>
            </div>

            {/* Large Typography Stack (Center) */}
            <div className="relative z-10 space-y-4 max-w-sm">
              <span className="text-[9px] font-royal font-bold uppercase tracking-[0.25em] text-[#c5a15a] bg-[#b88e38]/15 px-3 py-1.5 rounded-full border border-[#b88e38]/35 w-fit block">
                Long-Lasting Perfumes & Attars
              </span>
              <h2 className="font-royal text-3xl lg:text-4xl font-bold tracking-wide leading-tight text-[#faf8f5]">
                Authentic Scents <span className="text-[#c5a15a] italic font-serif font-medium">Made to Last</span>
              </h2>
              <p className="text-xs text-[#e7e2d9] leading-relaxed font-light">
                Handcrafted with pure oils and aged oud for a rich, beautiful fragrance that stays with you all day.
              </p>
            </div>

            {/* Benefit highlights (Bottom) */}
            <div className="relative z-10 grid grid-cols-3 gap-4 border-t border-[#b88e38]/25 pt-6 text-center text-[#faf8f5]/90">
              <div className="space-y-1.5 flex flex-col items-center">
                <Shield className="w-4 h-4 text-[#c5a15a]" />
                <span className="text-[9px] font-royal font-bold uppercase tracking-wider block">100% Original</span>
              </div>
              <div className="space-y-1.5 flex flex-col items-center">
                <Truck className="w-4 h-4 text-[#c5a15a]" />
                <span className="text-[9px] font-royal font-bold uppercase tracking-wider block">Free COD</span>
              </div>
              <div className="space-y-1.5 flex flex-col items-center">
                <RotateCcw className="w-4 h-4 text-[#c5a15a]" />
                <span className="text-[9px] font-royal font-bold uppercase tracking-wider block">Easy Returns</span>
              </div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
