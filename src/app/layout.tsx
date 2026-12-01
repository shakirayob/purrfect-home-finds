import type { Metadata } from "next";
import siteData from "@/data/products.json";
import "./globals.css";

export const metadata: Metadata = {
  title: `${siteData.brandName} — Top Curated Picks`,
  description: siteData.tagline,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-stone-50 text-stone-900 antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
