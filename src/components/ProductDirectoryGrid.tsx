"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Tag, ArrowRight, Star } from "lucide-react";

export interface DirectoryProduct {
  asin: string;
  slug?: string;
  title: string;
  brand?: string;
  category?: string;
  badge?: string;
  image: string;
  aiImages?: string[];
  aiImageAlt?: string;
  rating?: number;
  reviewCount?: number;
  boughtPastMonth?: string;
  features: string[];
}

export default function ProductDirectoryGrid({
  products,
}: {
  products: DirectoryProduct[];
}) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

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

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between border-b border-stone-200 pb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search reviews, brands, or features..."
            className="w-full bg-white border border-stone-300 rounded-xl pl-10 pr-4 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-amber-500"
          />
        </div>
        <div className="flex flex-wrap gap-2 items-center">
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
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((product) => {
          const href = `/products/${product.slug || product.asin}`;
          const heroImg = product.aiImages?.[0] || product.image;
          const isLifestyle = Boolean(product.aiImages?.[0]);
          const altText = (isLifestyle && product.aiImageAlt) ? product.aiImageAlt : product.title;
          return (
            <Link
              key={product.asin}
              href={href}
              className="group bg-white border border-stone-200/90 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-200 flex flex-col"
            >
              <div className={`relative aspect-square w-full bg-white flex items-center justify-center border-b border-stone-100 overflow-hidden ${isLifestyle ? "" : "p-7"}`}>
                {product.badge && (
                  <span className="absolute top-4 left-4 z-10 bg-stone-900/90 backdrop-blur-sm text-amber-300 text-[11px] font-bold px-3 py-1 rounded-full">
                    {product.badge}
                  </span>
                )}
                {product.rating && (
                  <span className="absolute top-4 right-4 z-10 bg-white/95 backdrop-blur-sm border border-stone-200 text-stone-900 text-[11px] font-bold px-2.5 py-1 rounded-full inline-flex items-center gap-1 shadow-xs">
                    <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                    {product.rating.toFixed(1)}
                    {product.reviewCount ? ` (${product.reviewCount >= 1000 ? `${(product.reviewCount / 1000).toFixed(1)}k` : product.reviewCount})` : ""}
                  </span>
                )}
                <img
                  src={heroImg}
                  alt={altText}
                  className={isLifestyle ? "w-full h-full object-cover group-hover:scale-105 transition duration-300" : "max-h-full max-w-full object-contain group-hover:scale-105 transition duration-300"}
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
          );
        })}
      </div>
    </div>
  );
}
