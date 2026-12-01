import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Star,
  ThumbsUp,
  AlertCircle,
  HelpCircle,
} from "lucide-react";
import siteData from "@/data/products.json";

function findProduct(slugOrAsin: string) {
  const key = slugOrAsin.toLowerCase();
  return siteData.products.find(
    (p) =>
      (p.slug && p.slug.toLowerCase() === key) ||
      p.asin.toLowerCase() === key
  );
}

export function generateStaticParams() {
  return siteData.products.map((p) => ({ asin: p.slug || p.asin }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ asin: string }>;
}): Promise<Metadata> {
  const { asin } = await params;
  const product = findProduct(asin);
  if (!product) return { title: siteData.brandName };

  const desc = product.reviewSummary || product.features[0] || siteData.tagline;
  const canonicalSlug = product.slug || product.asin;
  return {
    title: `${product.title} — Honest Review & Highlights | ${siteData.brandName}`,
    description: desc.slice(0, 155),
    alternates: {
      canonical: `https://purrfect-home-finds.vercel.app/products/${canonicalSlug}`,
    },
    openGraph: {
      title: product.title,
      description: desc.slice(0, 155),
      images: product.image ? [product.image] : [],
    },
  };
}

export default async function ProductSeoPage({
  params,
}: {
  params: Promise<{ asin: string }>;
}) {
  const { asin } = await params;
  const product = findProduct(asin);
  if (!product) notFound();

  const related = siteData.products
    .filter((p) => p.asin !== product.asin)
    .slice(0, 3);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    image: product.image,
    brand: product.brand ? { "@type": "Brand", name: product.brand } : undefined,
    description: product.reviewSummary || product.features.join(" "),
    sku: product.asin,
  };

  const faqJsonLd =
    product.faqs && product.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: product.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.a,
            },
          })),
        }
      : null;

  return (
    <div className="min-h-screen bg-[#faf8f5] text-stone-900 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <nav className="bg-stone-950 text-stone-100 px-5 py-4 sticky top-0 z-30 border-b border-stone-800">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            All {siteData.niche} Reviews
          </Link>
          <span className="text-xs font-medium text-stone-400">{siteData.brandName}</span>
        </div>
      </nav>

      <main className="flex-1 max-w-5xl w-full mx-auto px-5 py-10 space-y-12">
        <article className="bg-white border border-stone-200 rounded-3xl shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 bg-white p-8 flex items-center justify-center border-b md:border-b-0 md:border-r border-stone-100">
            <img
              src={product.image}
              alt={product.title}
              className="max-h-80 max-w-full object-contain"
            />
          </div>

          <div className="md:col-span-7 p-8 md:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
                <span className="text-amber-700">{product.brand || "Featured"}</span>
                {product.badge && (
                  <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-900 px-3 py-0.5 rounded-full">
                    <Star className="w-3 h-3 fill-amber-600 text-amber-600" />
                    {product.badge}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 bg-rose-100 text-rose-800 px-3 py-0.5 rounded-full">
                  High Demand
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-stone-900 leading-tight">
                {product.title}
              </h1>
              <p className="text-sm md:text-base text-stone-600 leading-relaxed">
                {product.reviewSummary || product.features[0]}
              </p>
              <div className="bg-amber-50 border border-amber-200/80 text-amber-950 text-xs font-medium px-3.5 py-2.5 rounded-xl flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <span>
                  Heads up: Popular sizes &amp; multi-packs sell out or change price frequently on Amazon — check today&apos;s live availability.
                </span>
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              <a
                href={product.affiliateUrl}
                target="_blank"
                rel="noopener noreferrer nofollow sponsored"
                className="w-full inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold py-4 px-6 rounded-2xl text-sm shadow-md transition"
              >
                Check Today&apos;s Price &amp; Stock on Amazon
                <ExternalLink className="w-4 h-4" />
              </a>
              <p className="text-[11px] text-stone-400 text-center">
                #ad • As an Amazon Associate I earn from qualifying purchases.
              </p>
            </div>
          </div>
        </article>

        {product.aiImages && product.aiImages.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-xl font-extrabold text-stone-900">
              Real-Home Inspiration
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {product.aiImages.map((imgUrl, idx) => (
                <div key={idx} className="rounded-2xl overflow-hidden border border-stone-200 bg-white shadow-sm">
                  <img
                    src={imgUrl}
                    alt={`${product.title} lifestyle view ${idx + 1}`}
                    className="w-full h-80 object-cover"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-8 space-y-8">
            <div className="bg-white border border-stone-200 rounded-3xl p-8 space-y-4">
              <h2 className="text-xl font-extrabold text-stone-900">
                Key Features &amp; Real-World Benefits
              </h2>
              <ul className="space-y-3.5">
                {product.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm md:text-base text-stone-700 leading-relaxed">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-6 space-y-3">
                <h3 className="font-bold text-emerald-900 text-sm uppercase tracking-wider flex items-center gap-2">
                  <ThumbsUp className="w-4 h-4" /> Best For
                </h3>
                <p className="text-sm text-emerald-950/85 leading-relaxed">
                  {product.bestFor || `Everyday upgrades in ${product.category || siteData.niche}.`}
                </p>
              </div>
              <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-6 space-y-3">
                <h3 className="font-bold text-amber-900 text-sm uppercase tracking-wider flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" /> Before You Buy
                </h3>
                <ul className="space-y-2 text-sm text-amber-950/80">
                  <li>• Verify sizing, flavor, or pack count directly on Amazon</li>
                  <li>• Stock &amp; bundle deals vary by seller</li>
                </ul>
              </div>
            </div>

            {product.faqs && product.faqs.length > 0 && (
              <div className="bg-white border border-stone-200 rounded-3xl p-8 space-y-5">
                <h2 className="text-xl font-extrabold text-stone-900 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-amber-600" />
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {product.faqs.map((item, idx) => (
                    <div key={idx} className="border-b border-stone-100 last:border-0 pb-4 last:pb-0">
                      <h3 className="font-bold text-stone-900 text-sm md:text-base">{item.q}</h3>
                      <p className="text-sm text-stone-600 mt-1 leading-relaxed">{item.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="md:col-span-4 space-y-5">
            <div className="bg-stone-900 text-stone-100 rounded-3xl p-7 space-y-5 sticky top-24">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Final Verdict
              </div>
              <h3 className="text-lg font-bold leading-snug">
                Worth It for {siteData.niche}?
              </h3>
              <p className="text-sm text-stone-300 leading-relaxed">
                {product.bestFor || `A reliable, top-rated choice in ${product.category || siteData.niche}.`}
              </p>
              <a
                href={product.affiliateUrl}
                target="_blank"
                rel="noopener noreferrer nofollow sponsored"
                className="w-full inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold py-3.5 px-5 rounded-xl text-sm transition"
              >
                View on Amazon
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </aside>
        </section>

        <section className="space-y-5 pt-4">
          <h2 className="text-lg font-extrabold text-stone-900">
            More Top-Rated {siteData.niche} Picks
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {related.map((item) => (
              <Link
                key={item.asin}
                href={`/products/${item.slug || item.asin}`}
                className="bg-white border border-stone-200 rounded-2xl p-5 hover:shadow-md transition flex flex-col justify-between gap-4"
              >
                <div className="h-36 flex items-center justify-center">
                  <img src={item.image} alt={item.title} className="max-h-full max-w-full object-contain" />
                </div>
                <div className="font-bold text-sm text-stone-900 line-clamp-2">
                  {item.title}
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-stone-100 border-t border-stone-200 py-10 px-5 text-center text-xs text-stone-500">
        <p className="font-bold text-stone-800">{siteData.brandName}</p>
        <p className="mt-1.5">
          Disclosure: As an Amazon Associate, we earn from qualifying purchases made through links on this site (#ad).
        </p>
      </footer>
    </div>
  );
}
