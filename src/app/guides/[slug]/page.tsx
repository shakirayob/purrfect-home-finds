import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  ListChecks,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import guidesData from "@/data/guides.json";
import siteData from "@/data/products.json";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return guidesData.guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = guidesData.guides.find((g) => g.slug === slug);
  if (!guide) return {};
  return {
    title: `${guide.title} — ${siteData.brandName}`,
    description: guide.excerpt,
    alternates: {
      canonical: `https://cats.kinfinds.com/guides/${guide.slug}`,
    },
    openGraph: {
      type: "article",
      siteName: siteData.brandName,
      url: `https://cats.kinfinds.com/guides/${guide.slug}`,
      title: guide.title,
      description: guide.excerpt,
      publishedTime: "2026-12-01T00:00:00Z",
      authors: [guide.author],
      images: [`https://cats.kinfinds.com${guide.heroImage}`],
    },
  };
}

export default async function GuideDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const guide = guidesData.guides.find((g) => g.slug === slug);
  if (!guide) notFound();

  const recommendedProducts = guide.recommendedAsins
    .map((asin) => siteData.products.find((p) => p.asin === asin))
    .filter((p): p is (typeof siteData.products)[number] => Boolean(p));

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.excerpt,
    image: `https://cats.kinfinds.com${guide.heroImage}`,
    author: {
      "@type": "Organization",
      name: guide.author,
    },
    publisher: {
      "@type": "Organization",
      name: siteData.brandName,
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5] text-stone-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <nav className="bg-white/85 backdrop-blur-md border-b border-stone-200/80 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="font-extrabold text-base sm:text-lg tracking-tight text-stone-900 flex items-center gap-2.5 shrink-0"
          >
            <img
              src="/images/brand-icon.png"
              alt={`${siteData.brandName} logo`}
              className="w-7 h-7 rounded-lg object-cover border border-stone-200"
            />
            {siteData.brandName}
          </Link>
          <div className="flex items-center gap-4 text-sm font-semibold text-stone-600">
            <Link href="/" className="hover:text-stone-900 transition">
              Catalog
            </Link>
            <Link href="/guides" className="text-amber-700 font-bold">
              Guides
            </Link>
            <Link href="/about" className="hover:text-stone-900 transition hidden sm:inline">
              About
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-4xl w-full mx-auto px-5 py-8 md:py-12 space-y-10">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-stone-500">
          <Link href="/" className="hover:text-stone-900">Home</Link>
          <span>/</span>
          <Link href="/guides" className="hover:text-stone-900">Guides</Link>
          <span>/</span>
          <span className="text-amber-700">{guide.category}</span>
        </div>

        <header className="space-y-5">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight text-stone-900">
            {guide.title}
          </h1>
          <p className="text-base md:text-lg text-stone-600 leading-relaxed">
            {guide.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-stone-500 border-y border-stone-200 py-3">
            <span className="font-semibold text-stone-800">By {guide.author}</span>
            <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              Reviewed by {guide.factCheckedBy}
            </span>
            <span>Updated {guide.updatedAt}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {guide.readTime}
            </span>
          </div>
        </header>

        <div className="rounded-3xl overflow-hidden border border-stone-200 bg-white max-w-xl mx-auto shadow-sm">
          <img
            src={guide.heroImage}
            alt={guide.heroAlt}
            className="w-full aspect-square object-cover"
          />
        </div>

        <section className="bg-amber-50/90 border border-amber-200 rounded-2xl p-5 md:p-6 space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-800">
            <Sparkles className="w-3.5 h-3.5" />
            Quick Takeaway (TL;DR)
          </div>
          <p className="text-sm md:text-base text-stone-800 leading-relaxed">
            {guide.tldr}
          </p>
        </section>

        <nav
          aria-label="Table of Contents"
          className="bg-white border border-stone-200 rounded-2xl p-5 space-y-3"
        >
          <div className="flex items-center gap-2 text-sm font-extrabold text-stone-900">
            <ListChecks className="w-4 h-4 text-amber-600" />
            In This Guide
          </div>
          <ul className="space-y-1.5 text-sm text-stone-600">
            {guide.sections.map((sec, idx) => (
              <li key={idx}>
                <a
                  href={`#section-${idx + 1}`}
                  className="hover:text-amber-700 hover:underline transition"
                >
                  {sec.heading}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#recommended-picks"
                className="font-semibold text-amber-700 hover:underline"
              >
                Editor&apos;s Recommended Picks for This Routine
              </a>
            </li>
          </ul>
        </nav>

        <article className="space-y-8">
          {guide.sections.map((sec, idx) => (
            <section
              key={idx}
              id={`section-${idx + 1}`}
              className="space-y-3 scroll-mt-24"
            >
              <h2 className="text-xl md:text-2xl font-extrabold text-stone-900">
                {sec.heading}
              </h2>
              <p className="text-stone-700 text-base leading-relaxed">
                {sec.body}
              </p>
              {sec.tip && (
                <div className="bg-stone-100 border-l-4 border-amber-500 rounded-r-xl px-4 py-3 text-sm text-stone-700">
                  <span className="font-bold text-stone-900">Pro Tip: </span>
                  {sec.tip}
                </div>
              )}
            </section>
          ))}
        </article>

        {recommendedProducts.length > 0 && (
          <section id="recommended-picks" className="space-y-5 pt-4 border-t border-stone-200 scroll-mt-24">
            <div className="space-y-1">
              <h2 className="text-2xl font-extrabold text-stone-900">
                Editor&apos;s Recommended Essentials
              </h2>
              <p className="text-sm text-stone-600">
                Curated picks that pair directly with the steps in this guide.
              </p>
            </div>

            <div className="space-y-5">
              {recommendedProducts.map((product) => {
                const highlights =
                  product.problemVsSolution?.whyThisWorks?.slice(0, 3) ??
                  product.features.slice(0, 3);
                return (
                  <div
                    key={product.asin}
                    className="bg-white border border-stone-200 rounded-3xl p-5 md:p-6 shadow-sm flex flex-col sm:flex-row gap-5 items-start"
                  >
                    <Link
                      href={`/products/${product.slug || product.asin}`}
                      className="w-full sm:w-36 aspect-square rounded-2xl overflow-hidden bg-stone-100 shrink-0 block"
                    >
                      <img
                        src={product.aiImages?.[0] || product.image}
                        alt={product.aiImageAlt || product.title}
                        className="w-full h-full object-cover"
                      />
                    </Link>
                    <div className="flex-1 space-y-3 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full">
                          {product.badge || "Verified Favorite"}
                        </span>
                        <span className="text-xs text-stone-500 font-medium">
                          {product.brand}
                        </span>
                      </div>
                      <h3 className="text-lg font-extrabold text-stone-900 leading-snug">
                        {product.title.split(/[|,(]/)[0].trim()}
                      </h3>
                      <p className="text-sm text-stone-600">
                        {product.bestFor || product.reviewSummary}
                      </p>
                      <ul className="space-y-1.5">
                        {highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-stone-700">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="pt-2 flex flex-wrap items-center gap-3">
                        <a
                          href={product.affiliateUrl}
                          target="_blank"
                          rel="nofollow sponsored noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-stone-900 hover:bg-amber-600 text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition"
                        >
                          Check Today&apos;s Price on Amazon
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        <Link
                          href={`/products/${product.slug || product.asin}`}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-stone-700 hover:text-amber-700 px-3 py-2"
                        >
                          Read Full Review <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                      <p className="text-[11px] text-stone-400">
                        We earn a commission if you make a purchase, at no additional cost to you (#ad).
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {guide.faqs && guide.faqs.length > 0 && (
          <section className="bg-white border border-stone-200 rounded-3xl p-6 md:p-8 space-y-5">
            <h2 className="text-xl font-extrabold text-stone-900">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {guide.faqs.map((faq, i) => (
                <div key={i} className="space-y-1.5 border-b border-stone-100 last:border-0 pb-4 last:pb-0">
                  <h3 className="font-bold text-stone-900 text-sm md:text-base">
                    {faq.q}
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="pt-2">
          <Link
            href="/guides"
            className="inline-flex items-center gap-2 text-sm font-bold text-stone-600 hover:text-stone-900"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Cat Care Guides
          </Link>
        </div>
      </main>

      <footer className="bg-stone-100 border-t border-stone-200 py-10 px-5 text-center text-xs text-stone-500 space-y-3">
        <div className="flex items-center justify-center gap-5 font-semibold text-stone-700">
          <Link href="/" className="hover:text-stone-900">Catalog</Link>
          <Link href="/guides" className="hover:text-stone-900">Guides</Link>
          <Link href="/about" className="hover:text-stone-900">About Us</Link>
          <Link href="/privacy" className="hover:text-stone-900">Privacy &amp; Disclosure</Link>
        </div>
        <p className="max-w-xl mx-auto">
          Disclosure: As an Amazon Associate, {siteData.brandName} earns from qualifying purchases made through links on this site (#ad).
        </p>
      </footer>
    </div>
  );
}
