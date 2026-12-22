import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ArticlesFilterGrid } from "@/components/journal/ArticlesFilterGrid";
import { MediaImage } from "@/components/ui/MediaImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatDate } from "@/lib/formatDate";
import {
  getArticleCategories,
  getArticleSummaries,
  getFeaturedArticleSummary,
} from "@/lib/cms/repository";
import {
  buildBreadcrumbJsonLd,
  DEFAULT_OG_IMAGE_URL,
  DEFAULT_OG_IMAGES,
  serializeJsonLd,
} from "@/lib/seo";

const TITLE = "Groundwork — The Practice Journal";
const DESCRIPTION =
  "Field notes, engineering explainers and project stories from Nirbhaya Geotech in Birtamode, Jhapa. Practical guidance on soil, foundations, design and building in eastern Nepal.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/journal",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/journal",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE_URL],
  },
};

export default async function JournalPage() {
  const [articles, featured, categories] = await Promise.all([
    getArticleSummaries(),
    getFeaturedArticleSummary(),
    getArticleCategories(),
  ]);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Groundwork Journal", path: "/journal" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbJsonLd),
        }}
      />
      {/* Matte-Black Editorial Header */}
      <section className="logo-facets text-white pt-12 pb-10 lg:pt-16 lg:pb-12 border-b border-[#262626]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="mb-3.5 border-l-2 border-[#E10600] pl-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#E10600] hero-subtext-shadow">
              The Practice Journal
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.025em] leading-[1.1] text-white hero-text-shadow">
              Groundwork
            </h1>
            <p className="mt-4 text-base sm:text-[17px] text-[#D1D1D1] leading-relaxed max-w-2xl hero-subtext-shadow">
              Field notes, engineering explainers and project stories from
              Birtamode — how ground conditions, design decisions and
              construction practice shape what gets built in eastern Nepal.
            </p>
          </div>

          <dl className="lg:col-span-5 grid grid-cols-3 border-t lg:border-t-0 lg:border-l border-[#262626] pt-6 lg:pt-0 lg:pl-8 gap-4">
            <div>
              <dt className="text-[11px] uppercase tracking-[0.1em] text-[#8E8E8E]">
                Articles
              </dt>
              <dd className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                {articles.length}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.1em] text-[#8E8E8E]">
                Topics
              </dt>
              <dd className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                {categories.length}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.1em] text-[#8E8E8E]">
                Written From
              </dt>
              <dd className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#E10600]">
                Jhapa
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Featured Article */}
      {featured ? (
        <section className="bg-white py-14 lg:py-20 border-b border-[#E0E0E0]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
              <SectionHeading
                eyebrow="Featured"
                title="The Lead Story"
                description="Start here — a practical guide for anyone planning to build, buy land or invest in ground investigation."
              />
              <Link
                href="/journal#all-articles"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A0A0A] underline underline-offset-4 decoration-[#C8C8C8] hover:decoration-[#E10600] hover:text-[#CC0000] transition-colors shrink-0"
              >
                All Articles
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <Link
                href={`/journal/${featured.slug}`}
                className="lg:col-span-7 block overflow-hidden bg-[#F3F3F3] border border-[#E0E0E0] group"
              >
                <div className="relative aspect-[16/10] w-full">
                  <MediaImage
                    asset={featured.cover}
                    fill
                    preload
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              </Link>

              <div className="lg:col-span-5 space-y-5">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#CC0000]">
                    {featured.category}
                  </p>
                  <h2 className="font-sans text-2xl sm:text-[1.85rem] font-semibold tracking-[-0.015em] leading-[1.2] text-[#0A0A0A]">
                    <Link
                      href={`/journal/${featured.slug}`}
                      className="hover:text-[#CC0000] transition-colors"
                    >
                      {featured.title}
                    </Link>
                  </h2>
                  <p className="font-mono text-[11px] text-[#666666]">
                    {formatDate(featured.publishedAt)} · {featured.readingTime}{" "}
                    · {featured.authorName}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-[#383838] leading-relaxed">
                  {featured.excerpt}
                </p>

                <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                  {featured.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] uppercase tracking-[0.08em] text-[#666666]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/journal/${featured.slug}`}
                  className="inline-flex items-center gap-2 bg-[#E10600] hover:bg-[#B80400] px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors"
                >
                  Read the Article
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          </div>
        </section>
      ) : null}

      {/* All Articles */}
      <section id="all-articles" className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-10">
          <SectionHeading
            eyebrow="The Journal"
            title="Notes on Ground, Design & Building"
            description="Browse by topic or search for a question you are trying to answer. Every article is written by the practice, not commissioned from outside."
          />

          <ArticlesFilterGrid articles={articles} categories={categories} />
        </div>
      </section>

      {/* Ask the Engineer CTA */}
      <section className="bg-[#F3F3F3] border-t-2 border-[#0A0A0A] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.02em] text-[#0A0A0A] leading-tight">
              Have a question about your site?
            </h2>
            <p className="text-sm sm:text-base text-[#383838] leading-relaxed max-w-2xl">
              If an article raises something specific to your plot, building or
              project, send it to our engineering desk. We will review the
              situation and point you to the right next step.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col lg:items-end gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 bg-[#E10600] hover:bg-[#B80400] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors"
            >
              Ask the Engineer
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A0A0A] underline underline-offset-4 decoration-[#C8C8C8] hover:decoration-[#E10600] hover:text-[#CC0000] transition-colors"
            >
              Browse the Practice Areas
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
