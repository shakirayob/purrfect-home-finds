import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, ArrowRight, ShieldCheck, Star } from "lucide-react";
import siteData from "@/data/products.json";
import ProductDirectoryGrid from "@/components/ProductDirectoryGrid";

export const metadata: Metadata = {
  title: `${siteData.brandName} — Top ${siteData.niche} Reviews & Buying Guide`,
  description: siteData.tagline,
  alternates: {
    canonical: "https://purrfect-home-finds.vercel.app/",
  },
};

export default function HomePage() {
  const products = siteData.products;
  const featured = products[0];
  const topRated = [...products]
    .filter((p) => p.rating && p.reviewCount)
    .sort((a, b) => (b.rating || 0) - (a.rating || 0) || (b.reviewCount || 0) - (a.reviewCount || 0))
    .slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5] text-stone-900">
      <nav className="bg-white/80 backdrop-blur-md border-b border-stone-200/80 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="font-extrabold text-lg tracking-tight text-stone-900 flex items-center gap-2.5"
          >
            <img
              src="/images/brand-icon.png"
              alt={`${siteData.brandName} logo`}
              className="w-7 h-7 rounded-lg object-cover border border-stone-200"
            />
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
          </div>

          {featured && (
            <Link
              href={`/products/${featured.slug || featured.asin}`}
              className="lg:col-span-5 bg-stone-900 border border-stone-800 rounded-3xl p-6 flex items-center gap-5 hover:border-amber-500/50 transition group"
            >
              <div className="w-28 h-28 bg-white rounded-2xl overflow-hidden shrink-0 flex items-center justify-center">
                <img
                  src={featured.aiImages?.[0] || featured.image}
                  alt={featured.aiImages?.[0] && featured.aiImageAlt ? featured.aiImageAlt : featured.title}
                  className={featured.aiImages?.[0] ? "w-full h-full object-cover" : "max-h-full max-w-full object-contain p-2.5"}
                />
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

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 py-10 space-y-16">
        {topRated.length > 0 && (
          <section aria-label="Top Rated by Cat Owners" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-stone-900 tracking-tight flex items-center gap-2">
                <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                Top Rated by Cat Owners
              </h2>
              <span className="text-xs font-medium text-stone-500">
                Verified Amazon Buyer Ratings · #ad
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {topRated.map((item) => (
                <Link
                  key={item.asin}
                  href={`/products/${item.slug || item.asin}`}
                  className="bg-white border border-stone-200/90 rounded-2xl p-4 flex items-center gap-4 hover:border-amber-400 hover:shadow-md transition"
                >
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-stone-100 shrink-0 flex items-center justify-center">
                    <img
                      src={item.aiImages?.[0] || item.image}
                      alt={item.aiImages?.[0] && item.aiImageAlt ? item.aiImageAlt : item.title}
                      className={item.aiImages?.[0] ? "w-full h-full object-cover" : "max-h-full max-w-full object-contain p-1.5"}
                    />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <div className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                      {item.rating?.toFixed(1)} ({item.reviewCount?.toLocaleString("en-US")})
                    </div>
                    <h3 className="text-sm font-bold text-stone-900 line-clamp-2 leading-snug">
                      {item.title.split(/[|,(]/)[0].trim()}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <ProductDirectoryGrid products={products} />

        {/* Editorial SEO Buying Guide */}
        <section className="bg-white border border-stone-200 rounded-3xl p-8 md:p-12 space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-stone-900">
            How to Choose the Best {siteData.niche} for Your Home
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm md:text-base text-stone-600 leading-relaxed">
            <div className="space-y-3">
              <h3 className="font-bold text-stone-900 text-lg">
                1. Prioritize Odor Control &amp; Easy-Clean Materials
              </h3>
              <p>
                Plastic litter trays absorb odors and scratches over time. Upgrading to a non-porous stainless steel litter box paired with low-dust clumping clay or probiotic litter dramatically cuts ammonia smells and keeps your floors cleaner in multi-cat households.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="font-bold text-stone-900 text-lg">
                2. Support Daily Hydration &amp; Dental Health
              </h3>
              <p>
                Many indoor cats do not drink enough standing water. Moving stainless steel water fountains encourage regular hydration, while moisture-rich lickable puree treats and vet-recommended dental chews help maintain healthy gums and kidneys.
              </p>
            </div>
          </div>
        </section>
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
