import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ExternalLink } from "lucide-react";
import siteData from "@/data/products.json";

export function generateStaticParams() {
  return siteData.products.map((p) => ({ asin: p.asin }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ asin: string }>;
}): Promise<Metadata> {
  const { asin } = await params;
  const product = siteData.products.find(
    (p) => p.asin.toUpperCase() === asin.toUpperCase()
  );
  if (!product) return { title: siteData.brandName };

  const desc = product.features[0] || siteData.tagline;
  return {
    title: `${product.title} — Review & Highlights | ${siteData.brandName}`,
    description: desc.slice(0, 155),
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
  const product = siteData.products.find(
    (p) => p.asin.toUpperCase() === asin.toUpperCase()
  );
  if (!product) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    image: product.image,
    brand: product.brand ? { "@type": "Brand", name: product.brand } : undefined,
    description: product.features.join(" "),
    sku: product.asin,
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav className="bg-stone-900 text-stone-100 px-5 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            All {siteData.niche} Picks
          </Link>
          <span className="text-xs text-stone-400">{siteData.brandName}</span>
        </div>
      </nav>

      <main className="flex-1 max-w-4xl w-full mx-auto px-5 py-10">
        <article className="bg-white border border-stone-200 rounded-3xl shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-2">
          <div className="bg-stone-50 p-8 flex items-center justify-center border-b md:border-b-0 md:border-r border-stone-200">
            <img
              src={product.image}
              alt={product.title}
              className="max-h-80 max-w-full object-contain"
            />
          </div>

          <div className="p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-700 uppercase tracking-wider">
                <span>{product.brand || "Featured"}</span>
                {product.badge && (
                  <span className="bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full">
                    {product.badge}
                  </span>
                )}
              </div>
              <h1 className="text-2xl font-bold text-stone-900 leading-snug">
                {product.title}
              </h1>
              <p className="text-xs font-semibold text-stone-500">
                Live price, colors, sizes &amp; verified reviews available on Amazon
              </p>

              <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500 pt-2">
                Key Highlights
              </h2>
              <ul className="space-y-2.5">
                {product.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-stone-600">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-stone-100">
              <a
                href={product.affiliateUrl}
                target="_blank"
                rel="noopener noreferrer nofollow sponsored"
                className="w-full inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-3.5 px-5 rounded-xl text-sm shadow-md transition"
              >
                Check Current Price on Amazon
                <ExternalLink className="w-4 h-4" />
              </a>
              <p className="text-[11px] text-stone-400 text-center">
                #ad • As an Amazon Associate I earn from qualifying purchases.
              </p>
            </div>
          </div>
        </article>
      </main>

      <footer className="bg-stone-100 border-t border-stone-200 py-8 px-5 text-center text-xs text-stone-500">
        <p className="font-medium text-stone-700">{siteData.brandName}</p>
        <p className="mt-1">
          Disclosure: As an Amazon Associate, we earn from qualifying purchases made through links on this site (#ad).
        </p>
      </footer>
    </div>
  );
}
