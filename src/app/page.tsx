"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, ExternalLink, X, CheckCircle2, Sparkles, Tag } from "lucide-react";
import siteData from "@/data/products.json";

interface Product {
  asin: string;
  title: string;
  brand?: string;
  price?: string;
  category?: string;
  badge?: string;
  image: string;
  images?: string[];
  features: string[];
  affiliateUrl: string;
}

function DirectoryContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  const products = siteData.products as Product[];

  const categories = useMemo(() => {
    const cats = new Set<string>(["All"]);
    for (const p of products) {
      if (p.category) cats.add(p.category);
    }
    return Array.from(cats);
  }, [products]);

  useEffect(() => {
    const pParam = searchParams.get("p");
    if (pParam) {
      const found = products.find(
        (item) => item.asin.toUpperCase() === pParam.toUpperCase()
      );
      if (found) {
        setSelectedProduct(found);
        setActiveImgIdx(0);
      }
    }
  }, [searchParams, products]);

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

  function openModal(product: Product) {
    setSelectedProduct(product);
    setActiveImgIdx(0);
    router.replace(`/?p=${product.asin}`, { scroll: false });
  }

  function closeModal() {
    setSelectedProduct(null);
    router.replace("/", { scroll: false });
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-stone-900 text-stone-50 border-b border-stone-800">
        <div className="max-w-6xl mx-auto px-5 py-12 md:py-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 text-xs font-semibold tracking-wide uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            {siteData.niche}
          </div>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
            {siteData.brandName}
          </h1>
          <p className="text-stone-300 mt-3 max-w-2xl text-base md:text-lg">
            {siteData.tagline}
          </p>

          <div className="mt-8 flex flex-col md:flex-row gap-4 items-stretch md:items-center">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search gear, brands, or features..."
                className="w-full bg-stone-800 border border-stone-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-stone-400 focus:outline-none focus:border-amber-400"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                    activeCategory === cat
                      ? "bg-amber-500 text-stone-950"
                      : "bg-stone-800 text-stone-300 hover:bg-stone-700"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 py-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-stone-500">
            Showing {filtered.length} Top-Rated Picks
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <article
              key={product.asin}
              onClick={() => openModal(product)}
              className="group cursor-pointer bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition duration-200 flex flex-col"
            >
              <div className="relative h-64 bg-white p-6 flex items-center justify-center border-b border-stone-100">
                {product.badge && (
                  <span className="absolute top-3 left-3 bg-stone-900 text-amber-300 text-[11px] font-bold px-2.5 py-1 rounded-full">
                    {product.badge}
                  </span>
                )}
                <img
                  src={product.image}
                  alt={product.title}
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between text-xs text-stone-500 mb-1.5">
                    <span className="font-semibold uppercase tracking-wide">
                      {product.brand || "Featured"}
                    </span>
                    {product.category && (
                      <span className="inline-flex items-center gap-1 bg-stone-100 px-2 py-0.5 rounded-md">
                        <Tag className="w-3 h-3" />
                        {product.category}
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-stone-900 text-base leading-snug line-clamp-2">
                    {product.title}
                  </h3>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-stone-100">
                  <span className="text-lg font-extrabold text-stone-900">
                    {product.price || "Check Price"}
                  </span>
                  <span className="text-xs font-semibold text-amber-700 group-hover:underline">
                    View Details →
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div
            className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl grid grid-cols-1 md:grid-cols-2 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-700"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="bg-stone-50 p-6 flex flex-col items-center justify-center gap-4 border-b md:border-b-0 md:border-r border-stone-200">
              <div className="h-72 w-full flex items-center justify-center">
                <img
                  src={
                    selectedProduct.images?.[activeImgIdx] ||
                    selectedProduct.image
                  }
                  alt={selectedProduct.title}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              {selectedProduct.images && selectedProduct.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto max-w-full py-1">
                  {selectedProduct.images.slice(0, 6).map((img, idx) => (
                    <button
                      key={img}
                      onClick={() => setActiveImgIdx(idx)}
                      className={`w-14 h-14 rounded-xl border p-1 bg-white shrink-0 ${
                        idx === activeImgIdx
                          ? "border-amber-500 ring-2 ring-amber-200"
                          : "border-stone-200"
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-contain" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="p-6 md:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-700 uppercase tracking-wider">
                  <span>{selectedProduct.brand || "Top Pick"}</span>
                  {selectedProduct.badge && (
                    <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                      {selectedProduct.badge}
                    </span>
                  )}
                </div>
                <h2 className="text-xl font-bold text-stone-900 leading-snug">
                  {selectedProduct.title}
                </h2>
                {selectedProduct.price && (
                  <div className="text-2xl font-extrabold text-stone-900">
                    {selectedProduct.price}
                  </div>
                )}
                <ul className="space-y-2.5 pt-2">
                  {selectedProduct.features.slice(0, 4).map((feat, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-stone-600">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-stone-100">
                <a
                  href={selectedProduct.affiliateUrl}
                  target="_blank"
                  rel="noopener noreferrer nofollow sponsored"
                  className="w-full inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-3.5 px-5 rounded-xl text-sm shadow-md transition"
                >
                  Check Price & Reviews on Amazon
                  <ExternalLink className="w-4 h-4" />
                </a>
                <p className="text-[11px] text-stone-400 text-center">
                  #ad • As an Amazon Associate I earn from qualifying purchases.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="bg-stone-100 border-t border-stone-200 py-8 px-5 text-center text-xs text-stone-500">
        <p className="font-medium text-stone-700">{siteData.brandName}</p>
        <p className="mt-1">
          Disclosure: As an Amazon Associate, we earn from qualifying purchases made through links on this site (#ad).
        </p>
      </footer>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-stone-500">Loading directory...</div>}>
      <DirectoryContent />
    </Suspense>
  );
}
