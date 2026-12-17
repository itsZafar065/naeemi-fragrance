import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Montserrat, Cinzel } from "next/font/google";
import "./globals.css";
import { AdminProvider } from "@/context/AdminContext";
import { CustomerProvider } from "@/context/CustomerContext";
import { CartProvider } from "@/context/CartContext";
import { LayoutWrapper } from "@/components/LayoutWrapper";
import { getSiteUrl } from "@/lib/site-url";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "NAEEMI FRAGRANCE | Luxury Perfumes & Pure Attars",
    template: "%s | NAEEMI FRAGRANCE",
  },
  description: "Naeemi Naam Hai Mohabbat Ka. Discover handcrafted pure attars, rich aged ouds, and long-lasting luxury perfumes.",
  keywords: "luxury perfume, naeemi fragrance, oud, pure attar, extrait de parfum",
  applicationName: "NAEEMI FRAGRANCE",
  authors: [{ name: "Naeemi Fragrance" }],
  creator: "Naeemi Fragrance",
  publisher: "Naeemi Fragrance",
  manifest: "/manifest.json",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "NAEEMI FRAGRANCE",
    title: "NAEEMI FRAGRANCE | Luxury Perfumes & Pure Attars",
    description: "Naeemi Naam Hai Mohabbat Ka. Discover handcrafted pure attars, rich aged ouds, and long-lasting luxury perfumes.",
    images: [{ url: "/heroimg.webp", width: 1200, height: 630, alt: "NAEEMI FRAGRANCE luxury perfume bottle" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NAEEMI FRAGRANCE | Luxury Perfumes & Pure Attars",
    description: "Naeemi Naam Hai Mohabbat Ka. Discover handcrafted pure attars, rich aged ouds, and long-lasting luxury perfumes.",
    images: ["/heroimg.webp"],
  },
  icons: {
    icon: "/site-logo.jpeg",
    shortcut: "/site-logo.jpeg",
    apple: "/site-logo.jpeg",
  },
};

export const viewport: Viewport = {
  themeColor: "#b88e38",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full light ${montserrat.variable} ${cormorant.variable} ${cinzel.variable} antialiased`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="min-h-full flex flex-col pb-20 md:pb-0 bg-[#faf8f5] text-[#1c1917] selection:bg-[#b88e38]/20 selection:text-[#1c1917] overflow-x-hidden">
        <AdminProvider>
          <CustomerProvider>
            <CartProvider>
              <LayoutWrapper>
                {children}
              </LayoutWrapper>
            </CartProvider>
          </CustomerProvider>
        </AdminProvider>
      </body>
    </html>
  );
}
