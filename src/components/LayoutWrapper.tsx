"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { usePathname } from "next/navigation";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { BottomNavigation } from "./BottomNavigation";
import { CartDrawer } from "./CartDrawer";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "";
  const isAdmin = pathname.startsWith("/naeemi-fragrance-secure-vault-admin-portal");
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showInstallBanner, setShowInstallBanner] = useState(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      if (typeof window !== "undefined" && localStorage.getItem("pwa-install-dismissed") !== "true") {
        setShowInstallBanner(true);
      }
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  const dismissInstallBanner = () => {
    if (typeof window !== "undefined") {
      localStorage.setItem("pwa-install-dismissed", "true");
    }
    setShowInstallBanner(false);
  };

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    if (typeof window !== "undefined") {
      localStorage.setItem("pwa-install-dismissed", "true");
    }
    setShowInstallBanner(false);
  };

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      if (process.env.NODE_ENV === "production") {
        let refreshing = false;
        const handleControllerChange = () => {
          if (!refreshing) {
            refreshing = true;
            window.location.reload();
          }
        };
        navigator.serviceWorker.addEventListener("controllerchange", handleControllerChange);

        navigator.serviceWorker
          .register("/sw.js")
          .then((reg) => {
            if (reg.waiting) {
              reg.waiting.postMessage({ type: "SKIP_WAITING" });
            }

            reg.onupdatefound = () => {
              const installingWorker = reg.installing;
              if (installingWorker) {
                installingWorker.onstatechange = () => {
                  if (installingWorker.state === "installed" && navigator.serviceWorker.controller) {
                    installingWorker.postMessage({ type: "SKIP_WAITING" });
                  }
                };
              }
            };
          })
          .catch(() => console.error("Service Worker registration failed."));

        return () => {
          navigator.serviceWorker.removeEventListener("controllerchange", handleControllerChange);
        };
      } else {
        navigator.serviceWorker.getRegistrations().then((registrations) => {
          for (const registration of registrations) {
            registration.unregister();
          }
        });
      }
    }
  }, []);

  return (
    <>
      {/* Luxury PWA Install Banner */}
      {showInstallBanner && (
        <div className="fixed bottom-24 left-4 right-4 md:left-auto md:right-6 md:w-96 z-50 p-4 bg-white/95 border border-[#b88e38]/30 text-[#1c1917] rounded-2xl shadow-xl flex flex-col gap-3 animate-fadeIn text-xs backdrop-blur-xl">
          <div className="flex justify-between items-start">
            <div className="space-y-0.5">
              <span className="text-[10px] font-extrabold text-[#8c671d] uppercase tracking-widest block font-royal">NAEEMI FRAGRANCE App</span>
              <h4 className="font-bold text-xs text-[#1c1917]">Install Naeemi Fragrance App</h4>
              <p className="text-[10px] text-[#57534e]">Enjoy fast ordering, easy order tracking, and a smooth experience on your phone.</p>
            </div>
            <button 
              onClick={dismissInstallBanner}
              className="text-[#78716c] hover:text-[#1c1917] p-1 cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleInstallClick}
              className="flex-1 py-2 gold-btn text-white font-bold text-[10px] rounded-xl transition-all cursor-pointer shadow-sm"
            >
              Install App
            </button>
            <button
              onClick={dismissInstallBanner}
              className="px-4 py-2 border border-[#b88e38]/30 hover:border-[#b88e38] text-[#57534e] hover:text-[#1c1917] font-medium text-[10px] rounded-xl transition-all cursor-pointer"
            >
              Maybe Later
            </button>
          </div>
        </div>
      )}

      {isAdmin ? (
        <main className="min-h-screen w-full bg-[#faf8f5] text-[#1c1917] p-4 md:p-8 animate-fadeIn">
          {children}
        </main>
      ) : (
        <>
          {/* Desktop & Mobile Royal Luxury Header */}
          <Navbar />

          {/* Main Content Area */}
          <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
            {children}
          </main>

          {/* Persistent Global Dark Luxury Footer */}
          <Footer />

          {/* Mobile Bottom Navigation */}
          <BottomNavigation />

          {/* Shopping Cart Drawer */}
          <CartDrawer />
        </>
      )}
    </>
  );
}
