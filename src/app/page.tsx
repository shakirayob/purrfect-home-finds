"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Sparkles, Tag, ArrowRight, ShieldCheck, Star } from "lucide-react";
import siteData from "@/data/products.json";

interface Product {
  asin: string;
  title: string;
  brand?: string;
  category?: string;
  badge?: string;
  image: string;
  features: string[];
  affiliateUrl: string;
}

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const products = siteData.products as Product[];

  const categories = useMemo(() => {
    const cats = new Set<string>(["All"]);
    for (const p of products) {
      if (p.category) cats.add(p.category);
    }
    return Array.from(cats);
  }, [products]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCat = activeCategory === "All" || p.category === activeCategory;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        (p.brand || "").toLowerCase().includes(q) ||
        p.features.some((f) => f.toLowerCase().includes(q));
      return matchCat && matchQ;
    });
  }, [products, activeCategory, query]);

  const featured = products[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5] text-stone-900">
      <nav className="bg-white/80 backdrop-blur-md border-b border-stone-200/80 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <Link href="/" className="font-extrabold text-lg tracking-tight text-stone-900 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            {siteData.brandName}
          </Link>
          <span className="text-xs font-medium text-stone-500 hidden sm:inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Independent Reviews &amp; Curated Guides
          </span>
        </div>
      </nav>

      <header className="bg-stone-950 text-stone-50 border-b border-stone-800">
        <div className="max-w-6xl mx-auto px-5 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/25 text-amber-300 text-xs font-bold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              {siteData.niche}
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.1]">
              {siteData.brandName}
            </h1>
            <p className="text-stone-300 text-base md:text-lg max-w-xl leading-relaxed">
              {siteData.tagline}
            </p>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search reviews, brands, or features..."
                  className="w-full bg-stone-900 border border-stone-700 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-stone-400 focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>
          </div>

          {featured && (
            <Link
              href={`/products/${featured.asin}`}
              className="lg:col-span-5 bg-stone-900 border border-stone-800 rounded-3xl p-6 flex items-center gap-5 hover:border-amber-500/50 transition group"
            >
              <div className="w-28 h-28 bg-white rounded-2xl p-2.5 shrink-0 flex items-center justify-center">
                <img src={featured.image} alt={featured.title} className="max-h-full max-w-full object-contain" />
              </div>
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-amber-400">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  Editor&apos;s #1 Pick
                </span>
                <h2 className="font-bold text-white text-base leading-snug line-clamp-2 group-hover:text-amber-300 transition">
                  {featured.title}
                </h2>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-stone-300 group-hover:text-white">
                  Read Full Review <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          )}
        </div>
      </header>

      <div className="max-w-6xl w-full mx-auto px-5 pt-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-5">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition ${
                  activeCategory === cat
                    ? "bg-stone-900 text-white"
                    : "bg-white border border-stone-200 text-stone-600 hover:bg-stone-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
            {filtered.length} Curated Reviews
          </span>
        </div>
      </div>

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <Link
              key={product.asin}
              href={`/products/${product.asin}`}
              className="group bg-white border border-stone-200/90 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-200 flex flex-col"
            >
              <div className="relative h-64 bg-white p-7 flex items-center justify-center border-b border-stone-100">
                {product.badge && (
                  <span className="absolute top-4 left-4 bg-stone-900 text-amber-300 text-[11px] font-bold px-3 py-1 rounded-full">
                    {product.badge}
                  </span>
                )}
                <img
                  src={product.image}
                  alt={product.title}
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-stone-500">
                    <span className="font-bold uppercase tracking-wider text-stone-600">
                      {product.brand || "Featured"}
                    </span>
                    {product.category && (
                      <span className="inline-flex items-center gap-1 bg-stone-100 px-2.5 py-0.5 rounded-full">
                        <Tag className="w-3 h-3" />
                        {product.category}
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-stone-900 text-lg leading-snug line-clamp-2 group-hover:text-amber-700 transition">
                    {product.title}
                  </h3>
                  <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed">
                    {product.features[0]}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-stone-100">
                  <span className="text-xs font-semibold text-stone-500">
                    In-Depth Review
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700">
                    Read Review <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <footer className="bg-stone-100 border-t border-stone-200 py-10 px-5 text-center text-xs text-stone-500">
        <p className="font-bold text-stone-800">{siteData.brandName}</p>
        <p className="mt-1.5 max-w-xl mx-auto">
          Disclosure: As an Amazon Associate, we earn from qualifying purchases made through links on this site (#ad).
        </p>
      </footer>
    </div>
  );
}
