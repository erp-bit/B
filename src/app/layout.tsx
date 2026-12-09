import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/smooth-scroll";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vitara.health"),
  title: {
    default: "Vitara — Pharmacy-grade care, delivered to your door",
    template: "%s · Vitara",
  },
  description:
    "Vitara is the modern pharmacy for patients and hospitals: licensed pharmacists, cold-chain-safe same-day delivery, auto-refills and hospital-grade procurement — all in one seamless e-commerce experience.",
  keywords: [
    "online pharmacy",
    "pharmaceutical e-commerce",
    "medicine delivery",
    "hospital procurement",
    "auto-refill prescriptions",
    "cold chain logistics",
    "Vitara",
  ],
  openGraph: {
    title: "Vitara — Pharmacy-grade care, delivered to your door",
    description:
      "Licensed pharmacists, cold-chain-safe same-day delivery and hospital-grade procurement. Shop medicines, vitamins and care plans online.",
    type: "website",
    siteName: "Vitara",
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Vitara — modern pharmacy" }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f4f7fb",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="overflow-x-clip bg-mist font-sans text-ink-900 antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink-900 focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
