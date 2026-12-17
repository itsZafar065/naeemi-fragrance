"use client";

import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { getPusherClient } from "@/lib/pusher";

export interface PerfumeVariant {
  volume: string;
  price: number;
  regularPrice?: number;
  stock: number;
  sku?: string;
  imageUrl?: string;
}

export interface Perfume {
  id: string;
  name: string;
  sku?: string;
  description: string;
  longDescription?: string;
  price: number;
  regularPrice?: number;
  salePrice?: number;
  volume: string;
  type: string;
  category: string;
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  stock: number;
  rating: number;
  imageUrl: string;
  variants?: PerfumeVariant[];
}

export interface OrderItem {
  perfumeId: string;
  name: string;
  quantity: number;
  price: number;
  volume?: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail?: string;
  customerPhone: string;
  customerAddress: string;
  items: OrderItem[];
  totalAmount: number;
  paymentSlipUrl?: string | null;
  status: "Pending" | "Shipped" | "Delivered" | "Cancelled";
  date: string;
}

export interface Coupon {
  code: string;
  discount: number;
  description: string;
}

export interface StoreSettings {
  websiteName: string;
  tagline: string;
  codEnabled: boolean;
  easyPaisaAccount: string;
  shippingFee: number;
  freeShippingThreshold: number;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  emailTemplateOrder: string;
  adminUsers: string[];
}

export interface AdminUser {
  email: string;
  role: "Owner" | "Admin" | "Manager";
  name: string;
}

export interface SystemLog {
  _id?: string;
  action: string;
  user: string;
  role?: string;
  date: string;
  details: string;
}

export interface RegisteredCustomer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  createdAt?: string;
}

export interface NewStaffInput {
  name: string;
  email: string;
  password: string;
  role: "Owner" | "Admin" | "Manager";
}

function getErrorMessage(err: unknown, fallback = "An unexpected error occurred."): string {
  return err instanceof Error ? err.message : fallback;
}

interface AdminContextType {
  products: Perfume[];
  orders: Order[];
  coupons: Coupon[];
  settings: StoreSettings;
  adminUser: AdminUser | null;
  systemLogs: SystemLog[];
  loading: boolean;
  registeredCustomers: RegisteredCustomer[];
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
  addProduct: (product: Omit<Perfume, "id" | "rating">) => Promise<{ success: boolean; error?: string }>;
  updateProduct: (id: string, updatedProduct: Partial<Perfume>) => Promise<{ success: boolean; error?: string }>;
  deleteProduct: (id: string) => Promise<{ success: boolean; error?: string }>;
  placeOrder: (customerName: string, customerEmail: string, customerPhone: string, customerAddress: string, items: OrderItem[], totalAmount: number, paymentSlipUrl?: string | null, couponCode?: string | null) => Promise<{ success: boolean; orderId?: string; error?: string }>;
  updateOrderStatus: (orderId: string, status: Order["status"]) => Promise<{ success: boolean; error?: string }>;
  getSalesSummary: () => { totalSales: number; totalOrders: number; pendingOrders: number; lowStockCount: number };
  addCoupon: (coupon: Coupon) => Promise<{ success: boolean; error?: string }>;
  deleteCoupon: (code: string) => Promise<{ success: boolean; error?: string }>;
  updateSettings: (settings: Partial<StoreSettings>, saveToDb?: boolean) => void;
  staffUsers: AdminUser[];
  addStaff: (user: NewStaffInput) => Promise<{ success: boolean; error?: string }>;
  deleteStaff: (email: string) => Promise<{ success: boolean; error?: string }>;
}

const DEFAULT_SETTINGS: StoreSettings = {
  websiteName: "Naeemi Fragrance",
  tagline: "Naeemi Naam Hai Mohabbat Ka",
  codEnabled: true,
  easyPaisaAccount: "03092184760",
  shippingFee: 250,
  freeShippingThreshold: 6000,
  metaTitle: "Naeemi Fragrance | Premium Scent & Oud Store",
  metaDescription: "Explore luxury fragrances including Shams Un Naeemi, Oud Un Naeemi, and Qaswa.",
  metaKeywords: "Naeemi Fragrance, Shams Un Naeemi, Oud Un Naeemi, Qaswa",
  emailTemplateOrder: "Dear {{name}}, Thank you for placing your order.",
  adminUsers: ["owner@naeemi.com", "admin@naeemi.com", "manager@naeemi.com"],
};

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Perfume[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [settings, setSettings] = useState<StoreSettings>(DEFAULT_SETTINGS);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [systemLogs, setSystemLogs] = useState<SystemLog[]>([]);
  const [staffUsers, setStaffUsers] = useState<AdminUser[]>([]);
  const [registeredCustomers, setRegisteredCustomers] = useState<RegisteredCustomer[]>([]);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname() || "";

  const settingsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Load route-appropriate data only where needed (prevents 3+ DB calls on every public page)
  useEffect(() => {
    const isAdminRoute = pathname.startsWith("/naeemi-fragrance-secure-vault-admin-portal");
    const isCheckoutRoute = pathname.startsWith("/checkout");

    if (!isAdminRoute && !isCheckoutRoute) {
      setLoading(false);
      return;
    }

    if (isAdminRoute && typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("naeemi_admin_user");
        if (stored) {
          setAdminUser(JSON.parse(stored));
        }
      } catch {}
    }

    async function initData() {
      try {
        setLoading(true);
        if (isCheckoutRoute) {
          const settingsRes = await fetch("/api/settings");
          if (settingsRes.ok) {
            const settingsData = await settingsRes.json();
            if (settingsData && Object.keys(settingsData).length > 0) {
              setSettings(settingsData);
            }
          }
          return;
        }

        const [prodRes, settingsRes, sessionRes] = await Promise.all([
          fetch("/api/products"),
          fetch("/api/settings"),
          fetch("/api/auth/session")
        ]);

        if (prodRes.ok) {
          const prodData = await prodRes.json();
          setProducts(prodData);
        }

        if (settingsRes.ok) {
          const settingsData = await settingsRes.json();
          if (settingsData && Object.keys(settingsData).length > 0) {
            setSettings(settingsData);
          }
        }

        if (sessionRes.ok) {
          const sessionData = await sessionRes.json();
          if (sessionData.authenticated) {
            setAdminUser(sessionData.user);
            if (typeof window !== "undefined") {
              try {
                localStorage.setItem("naeemi_admin_user", JSON.stringify(sessionData.user));
              } catch {}
            }
            
            // Trigger parallel fetch of authenticated admin dashboard records
            const [ordersRes, staffRes, couponsRes] = await Promise.all([
              fetch("/api/orders"),
              fetch("/api/admins"),
              fetch("/api/coupons")
            ]);

            if (ordersRes.ok) {
              const data = await ordersRes.json();
              setOrders(data.orders || []);
              setSystemLogs(data.logs || []);
              setRegisteredCustomers(data.customers || []);
            }
            
            if (staffRes.ok) {
              const staffData = await staffRes.json();
              setStaffUsers(staffData || []);
            }

            if (couponsRes.ok) {
              const couponsData = await couponsRes.json();
              setCoupons(couponsData);
            }
          } else {
            setAdminUser(null);
            if (typeof window !== "undefined") {
              try {
                localStorage.removeItem("naeemi_admin_user");
              } catch {}
            }
          }
        } else if (sessionRes.status === 401) {
          setAdminUser(null);
          if (typeof window !== "undefined") {
            try {
              localStorage.removeItem("naeemi_admin_user");
            } catch {}
          }
        }
      } catch (err) {
        console.error("Failed to initialize database connection.");
      } finally {
        setLoading(false);
      }
    }
    initData();
  }, [pathname]);

  const fetchAdminData = async () => {
    try {
      const [ordersRes, staffRes] = await Promise.all([
        fetch("/api/orders"),
        fetch("/api/admins")
      ]);

      if (ordersRes.ok) {
        const data = await ordersRes.json();
        setOrders(data.orders || []);
        setSystemLogs(data.logs || []);
        setRegisteredCustomers(data.customers || []);
      }
      
      if (staffRes.ok) {
        const staffData = await staffRes.json();
        setStaffUsers(staffData || []);
      }
    } catch (e) {
      console.error("Failed to fetch admin dashboard records.");
    }
  };

  // Pusher real-time updates subscription hook for admin dashboard operations
  useEffect(() => {
    if (typeof window === "undefined" || !adminUser) return;

    const pusher = getPusherClient();
    if (!pusher) return;

    const channel = pusher.subscribe("naeemi-channel");

    channel.bind("new-order", () => {
      fetchAdminData();
      setSystemLogs((prev) => [
        {
          action: "Order Placed",
          user: "[REDACTED]",
          role: "Customer",
          date: new Date().toISOString(),
          details: "New order placed. Refreshing authorized dashboard data."
        },
        ...prev
      ]);
    });

    channel.bind("order-status-updated", (data: { orderId: string; status: Order["status"] }) => {
      setOrders((prev) => prev.map((o) => (o.id === data.orderId ? { ...o, status: data.status } : o)));
      setSystemLogs((prev) => [
        {
          action: "Order Status Sync",
          user: "System",
          date: new Date().toISOString(),
          details: `Synced order status for ${data.orderId} to '${data.status}' in real-time.`
        },
        ...prev
      ]);
    });

    channel.bind("product-catalog-updated", (data: { action: string; product?: Perfume; productId?: string }) => {
      if (data.action === "create" && data.product) {
        setProducts((prev) => {
          const exists = prev.some((p) => p.id === data.product!.id);
          return exists ? prev : [...prev, data.product!];
        });
      } else if (data.action === "update" && data.product) {
        setProducts((prev) => prev.map((p) => (p.id === data.product!.id ? data.product! : p)));
      } else if (data.action === "delete" && data.productId) {
        setProducts((prev) => prev.filter((p) => p.id !== data.productId));
      }
    });

    channel.bind("customer-registered", () => {
      fetchAdminData();
      setSystemLogs((prev) => [
        {
          action: "Customer Registered",
          user: "[REDACTED]",
          role: "Customer",
          date: new Date().toISOString(),
          details: "New customer verified profile. Refreshing authorized dashboard data."
        },
        ...prev
      ]);
    });

    return () => {
      channel.unbind_all();
      pusher.unsubscribe("naeemi-channel");
    };
  }, [adminUser]);

  const login = async (email: string, password: string) => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        return { success: false, error: errorData.error || "Authentication failed." };
      }

      const data = await res.json();
      setAdminUser(data.user);
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem("naeemi_admin_user", JSON.stringify(data.user));
        } catch {}
      }
      await fetchAdminData();
      return { success: true };
    } catch (err: unknown) {
      return { success: false, error: getErrorMessage(err) };
    }
  };

  const logout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch (err) {
      console.error("Logout failed.");
    } finally {
      setAdminUser(null);
      if (typeof window !== "undefined") {
        try {
          localStorage.removeItem("naeemi_admin_user");
        } catch {}
      }
      setOrders([]);
      setSystemLogs([]);
    }
  };

  const refreshSession = async () => {
    try {
      const res = await fetch("/api/auth/session");
      if (res.ok) {
        const data = await res.json();
        if (data.authenticated) {
          setAdminUser(data.user);
          if (typeof window !== "undefined") {
            try {
              localStorage.setItem("naeemi_admin_user", JSON.stringify(data.user));
            } catch {}
          }
          await fetchAdminData();
        } else {
          setAdminUser(null);
          if (typeof window !== "undefined") {
            try {
              localStorage.removeItem("naeemi_admin_user");
            } catch {}
          }
        }
      }
    } catch {}
  };

  const addProduct = async (product: Omit<Perfume, "id" | "rating">) => {
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product),
      });

      if (!res.ok) {
        const errorData = await res.json();
        return { success: false, error: errorData.error || "Failed to add product." };
      }

      const data = await res.json();
      setProducts([...products, data.product]);
      return { success: true };
    } catch (err: unknown) {
      return { success: false, error: getErrorMessage(err) };
    }
  };

  const updateProduct = async (id: string, updatedProduct: Partial<Perfume>) => {
    try {
      const res = await fetch("/api/products", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...updatedProduct }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        return { success: false, error: errorData.error || "Failed to update product." };
      }

      setProducts(products.map((p) => (p.id === id ? { ...p, ...updatedProduct } : p)));
      return { success: true };
    } catch (err: unknown) {
      return { success: false, error: getErrorMessage(err) };
    }
  };

  const deleteProduct = async (id: string) => {
    try {
      const res = await fetch(`/api/products?id=${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        const errorData = await res.json();
        return { success: false, error: errorData.error || "Failed to delete product." };
      }

      setProducts(products.filter((p) => p.id !== id));
      return { success: true };
    } catch (err: unknown) {
      return { success: false, error: getErrorMessage(err) };
    }
  };

  const placeOrder = async (
    customerName: string,
    customerEmail: string,
    customerPhone: string,
    customerAddress: string,
    items: OrderItem[],
    totalAmount: number,
    paymentSlipUrl?: string | null,
    couponCode?: string | null
  ) => {
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          customerName, 
          customerEmail, 
          customerPhone, 
          customerAddress, 
          items, 
          totalAmount,
          paymentSlipUrl: paymentSlipUrl || null,
          couponCode: couponCode || null
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        return { success: false, error: errorData.error || "Failed to place order." };
      }

      const data = await res.json();

      // Refresh product stock local state after checkout
      const updatedProducts = products.map((prod) => {
        const orderItem = items.find((item) => item.perfumeId === prod.id);
        if (orderItem) {
          return {
            ...prod,
            stock: Math.max(0, prod.stock - orderItem.quantity),
          };
        }
        return prod;
      });
      setProducts(updatedProducts);

      return { success: true, orderId: data.orderId };
    } catch (err: unknown) {
      return { success: false, error: getErrorMessage(err) };
    }
  };

  const updateOrderStatus = async (orderId: string, status: Order["status"]) => {
    try {
      const res = await fetch("/api/orders", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, status }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        return { success: false, error: errorData.error || "Failed to update order status." };
      }

      setOrders(orders.map((o) => (o.id === orderId ? { ...o, status } : o)));
      return { success: true };
    } catch (err: unknown) {
      return { success: false, error: getErrorMessage(err) };
    }
  };

  const getSalesSummary = () => {
    const totalSales = orders
      .filter((o) => o.status !== "Cancelled")
      .reduce((sum, o) => sum + o.totalAmount, 0);

    const totalOrders = orders.length;
    const pendingOrders = orders.filter((o) => o.status === "Pending").length;
    const lowStockCount = products.filter((p) => p.stock <= 5).length;

    return {
      totalSales,
      totalOrders,
      pendingOrders,
      lowStockCount,
    };
  };

  const addCoupon = async (coupon: Coupon): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await fetch("/api/coupons", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(coupon),
      });

      if (!res.ok) {
        const errorData = await res.json();
        return { success: false, error: errorData.error || "Failed to create coupon." };
      }

      setCoupons([...coupons, coupon]);
      return { success: true };
    } catch (err: unknown) {
      return { success: false, error: getErrorMessage(err) };
    }
  };

  const deleteCoupon = async (code: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await fetch(`/api/coupons?code=${code}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        const errorData = await res.json();
        return { success: false, error: errorData.error || "Failed to delete coupon." };
      }

      setCoupons(coupons.filter((c) => c.code !== code));
      return { success: true };
    } catch (err: unknown) {
      return { success: false, error: getErrorMessage(err) };
    }
  };

  const updateSettings = (updatedFields: Partial<StoreSettings>, saveToDb: boolean = true) => {
    const updated = { ...settings, ...updatedFields };
    setSettings(updated);

    if (!saveToDb) return;

    // Debounced update to MongoDB to prevent rapid keypress API flood
    if (settingsTimeoutRef.current) clearTimeout(settingsTimeoutRef.current);

    settingsTimeoutRef.current = setTimeout(async () => {
      try {
        await fetch("/api/settings", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updated),
        });
      } catch (err) {
        console.error("Failed to save settings modifications to database.");
      }
    }, 1000);
  };

  const addStaff = async (user: NewStaffInput): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await fetch("/api/admins", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });

      if (!res.ok) {
        const errorData = await res.json();
        return { success: false, error: errorData.error || "Failed to create staff account." };
      }

      const data = await res.json();
      setStaffUsers([...staffUsers, data.user]);
      return { success: true };
    } catch (err: unknown) {
      return { success: false, error: getErrorMessage(err) };
    }
  };

  const deleteStaff = async (email: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await fetch(`/api/admins?email=${email}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        const errorData = await res.json();
        return { success: false, error: errorData.error || "Failed to revoke staff credentials." };
      }

      setStaffUsers(staffUsers.filter((u) => u.email !== email));
      return { success: true };
    } catch (err: unknown) {
      return { success: false, error: getErrorMessage(err) };
    }
  };

  return (
    <AdminContext.Provider
      value={{
        products,
        orders,
        coupons,
        settings,
        adminUser,
        systemLogs,
        registeredCustomers,
        loading,
        login,
        logout,
        refreshSession,
        addProduct,
        updateProduct,
        deleteProduct,
        placeOrder,
        updateOrderStatus,
        getSalesSummary,
        addCoupon,
        deleteCoupon,
        updateSettings,
        staffUsers,
        addStaff,
        deleteStaff,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error("useAdmin must be used within an AdminProvider");
  }
  return context;
};
