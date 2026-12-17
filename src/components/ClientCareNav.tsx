"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Truck, RotateCcw, HelpCircle, ShieldCheck, ChevronRight } from "lucide-react";

interface ClientCareNavProps {
  currentPageTitle: string;
}

export const ClientCareNav: React.FC<ClientCareNavProps> = ({ currentPageTitle }) => {
  const pathname = usePathname();

  const links = [
    {
      label: "Shipping & Delivery",
      mobileLabel: "Shipping & Delivery",
      href: "/shipping-policy",
      icon: Truck,
    },
    {
      label: "Returns & Exchange",
      mobileLabel: "Returns & Exchange",
      href: "/returns-exchange",
      icon: RotateCcw,
    },
    {
      label: "Frequently Asked Questions",
      mobileLabel: "FAQs",
      href: "/faq",
      icon: HelpCircle,
    },
    {
      label: "Privacy & Terms",
      mobileLabel: "Privacy & Terms",
      href: "/privacy-policy",
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="space-y-3 sm:space-y-4 mb-5 sm:mb-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-1.5 text-[10px] sm:text-[11px] text-[#78716c] flex-wrap text-center">
        <Link href="/" className="hover:text-[#1c1917] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3 h-3 text-[#b88e38]/60 shrink-0" />
        <span className="text-[#8c671d] font-medium">Customer Support</span>
        <ChevronRight className="w-3 h-3 text-[#b88e38]/60 shrink-0" />
        <span className="text-[#1c1917] font-semibold truncate max-w-[160px] sm:max-w-none">
          {currentPageTitle}
        </span>
      </nav>

      {/* Navigation Pills (Mobile Smooth Scrollable Bar / Desktop Centered Wrap) */}
      <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar scroll-smooth py-1 px-1 -mx-2 sm:mx-0 sm:flex-wrap sm:justify-center">
        {links.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-200 ${
                isActive
                  ? "bg-[#1c1917] text-[#faf8f5] shadow-sm font-semibold"
                  : "bg-white/90 hover:bg-white text-[#57534e] hover:text-[#1c1917] border border-[#b88e38]/20 hover:border-[#b88e38]/40 shadow-2xs"
              }`}
            >
              <Icon
                className={`w-3.5 h-3.5 shrink-0 ${
                  isActive ? "text-[#c5a15a]" : "text-[#8c671d]"
                }`}
              />
              <span className="sm:hidden">{link.mobileLabel}</span>
              <span className="hidden sm:inline">{link.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
