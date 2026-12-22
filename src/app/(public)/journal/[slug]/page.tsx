import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { MediaImage } from "@/components/ui/MediaImage";
import { formatDate } from "@/lib/formatDate";
import {
  getArticleBySlug,
  getArticleSummaries,
  getProjectBySlug,
  getRelatedArticles,
  getServiceBySlug,
} from "@/lib/cms/repository";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  resolveOgImageUrl,
  serializeJsonLd,
} from "@/lib/seo";
import type { Service } from "@/types/cms";

export const instant = false;

export async function generateStaticParams() {
  const articles = await getArticleSummaries();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };

  const url = `/journal/${article.slug}`;
  const ogImage = resolveOgImageUrl(article.cover);

  return {
    title: article.seo.title,
    description: article.seo.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      title: article.seo.title,
      description: article.seo.description,
      url,
      publishedTime: article.publishedAt,
      authors: [article.authorName],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: article.cover.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.seo.title,
      description: article.seo.description,
      images: [ogImage],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const [relatedArticles, relatedProject, serviceResults] = await Promise.all([
    getRelatedArticles(article.slug, 3),
    article.relatedProjectSlug
      ? getProjectBySlug(article.relatedProjectSlug)
      : Promise.resolve(undefined),
    Promise.all(
      (article.relatedServiceSlugs ?? []).map((serviceSlug) =>
        getServiceBySlug(serviceSlug)
      )
    ),
  ]);

  const relatedServices = serviceResults.filter(
    (service): service is Service => Boolean(service)
  );

  const jsonLd = buildArticleJsonLd(article);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Groundwork", path: "/journal" },
    { name: article.title, path: `/journal/${article.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />

      {/* Matte-Black Article Header */}
      <section className="logo-facets text-white pt-12 pb-10 lg:pt-16 lg:pb-12 border-b border-[#262626]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 hero-subtext-shadow">
            <Link
              href="/journal"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#D1D1D1] hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#E10600]" />
              Groundwork / {article.category}
            </Link>
            <span className="text-xs text-[#8E8E8E]">
              {formatDate(article.publishedAt)} · {article.readingTime}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.02em] leading-[1.1] text-white max-w-4xl hero-text-shadow">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-[#D1D1D1] leading-relaxed max-w-3xl hero-subtext-shadow">
            {article.excerpt}
          </p>

          <p className="pt-1 text-xs text-[#8E8E8E]">
            <span className="text-[#D1D1D1] font-semibold">
              {article.authorName}
            </span>
            {" · "}
            {article.authorRole}
          </p>
        </div>
      </section>

      {/* Cover Image */}
      <section className="bg-white pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <figure>
            <div className="relative aspect-[16/9] sm:aspect-[21/10] w-full overflow-hidden bg-[#F3F3F3] border border-[#E0E0E0]">
              <MediaImage
                asset={article.cover}
                fill
                preload
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-xs text-[#666666]">
              {article.cover.alt}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Article Body & Sidebar */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <article className="lg:col-span-8 space-y-6">
            {article.body.map((block, index) => {
              if (block.type === "heading") {
                return (
                  <h2
                    key={index}
                    className="pt-3 font-display text-2xl sm:text-[1.75rem] font-semibold tracking-[0.02em] text-[#0A0A0A] leading-tight"
                  >
                    {block.text}
                  </h2>
                );
              }

              if (block.type === "paragraph") {
                return (
                  <p
                    key={index}
                    className="text-[15px] sm:text-base text-[#383838] leading-[1.8]"
                  >
                    {block.text}
                  </p>
                );
              }

              if (block.type === "list") {
                return (
                  <ul
                    key={index}
                    className="space-y-2.5 border-l-2 border-[#E0E0E0] pl-5 text-[15px] sm:text-base text-[#383838] leading-relaxed"
                  >
                    {block.items.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#E10600]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                );
              }

              if (block.type === "quote") {
                return (
                  <blockquote
                    key={index}
                    className="border-l-2 border-[#E10600] pl-5 py-1 space-y-2"
                  >
                    <p className="font-display text-xl sm:text-2xl font-semibold tracking-[0.01em] text-[#0A0A0A] leading-snug">
                      {block.text}
                    </p>
                    {block.attribution ? (
                      <cite className="block not-italic text-xs text-[#666666]">
                        {block.attribution}
                      </cite>
                    ) : null}
                  </blockquote>
                );
              }

              return (
                <figure key={index} className="py-2">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F3F3F3] border border-[#E0E0E0]">
                    <MediaImage
                      asset={block.asset}
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="object-cover"
                    />
                  </div>
                  {block.caption ? (
                    <figcaption className="mt-2 text-xs text-[#666666]">
                      {block.caption}
                    </figcaption>
                  ) : null}
                </figure>
              );
            })}
          </article>

          <aside className="lg:col-span-4 space-y-8">
            <div className="bg-[#F3F3F3] border border-[#E0E0E0] p-7 space-y-6">
              <h3 className="border-l-2 border-[#E10600] pl-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#CC0000]">
                Article Facts
              </h3>

              <dl className="space-y-4 text-sm">
                <div className="border-b border-[#C8C8C8] pb-3.5">
                  <dt className="text-xs text-[#666666]">Topic</dt>
                  <dd className="mt-1 font-semibold text-[#0A0A0A]">
                    {article.category}
                  </dd>
                </div>
                <div className="border-b border-[#C8C8C8] pb-3.5">
                  <dt className="text-xs text-[#666666]">Published</dt>
                  <dd className="mt-1 font-semibold text-[#0A0A0A]">
                    {formatDate(article.publishedAt)}
                  </dd>
                </div>
                <div className="border-b border-[#C8C8C8] pb-3.5">
                  <dt className="text-xs text-[#666666]">Author</dt>
                  <dd className="mt-1 font-semibold text-[#0A0A0A]">
                    {article.authorName}
                  </dd>
                  <dd className="mt-0.5 text-xs text-[#666666]">
                    {article.authorRole}
                  </dd>
                </div>
                <div className="pb-1">
                  <dt className="text-xs text-[#666666]">Tags</dt>
                  <dd className="mt-1.5 font-mono text-xs text-[#0A0A0A]">
                    {article.tags.join(" · ")}
                  </dd>
                </div>
              </dl>

              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 w-full bg-[#E10600] hover:bg-[#B80400] px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors"
              >
                Ask About Your Site
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {relatedProject ? (
              <div className="space-y-4">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#666666]">
                  Related Case Study
                </h3>
                <Link
                  href={`/projects/${relatedProject.slug}`}
                  className="group block border-t border-[#E0E0E0] pt-4"
                >
                  <div className="flex items-center justify-between text-xs font-semibold text-[#CC0000]">
                    <span>{relatedProject.sector}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#666666] group-hover:text-[#CC0000]" />
                  </div>
                  <p className="mt-1.5 font-sans text-base font-semibold text-[#0A0A0A] group-hover:text-[#CC0000] transition-colors leading-snug">
                    {relatedProject.title}
                  </p>
                  <p className="mt-1 text-xs text-[#666666]">
                    {relatedProject.location} · {relatedProject.year}
                  </p>
                </Link>
              </div>
            ) : null}

            {relatedServices.length > 0 ? (
              <div className="space-y-4">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#666666]">
                  Related Services
                </h3>
                <div className="border-t border-[#E0E0E0]">
                  {relatedServices.map((service) => (
                    <Link
                      key={service.id}
                      href={`/services/${service.slug}`}
                      className="group flex items-center justify-between gap-3 py-3 border-b border-[#E0E0E0] text-sm font-semibold text-[#0A0A0A] hover:text-[#CC0000] transition-colors"
                    >
                      <span>{service.shortTitle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#666666] group-hover:text-[#CC0000]" />
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </aside>
        </div>
      </section>

      {/* Related Articles */}
      {relatedArticles.length > 0 ? (
        <section className="bg-[#F3F3F3] border-y border-[#E0E0E0] py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-9">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="mb-3 border-l-2 border-[#E10600] pl-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#CC0000]">
                  Keep Reading
                </p>
                <h2 className="font-display text-2xl sm:text-[2rem] font-semibold tracking-[0.02em] text-[#0A0A0A]">
                  More from Groundwork
                </h2>
              </div>
              <Link
                href="/journal"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A0A0A] underline underline-offset-4 decoration-[#C8C8C8] hover:decoration-[#E10600] hover:text-[#CC0000] transition-colors shrink-0"
              >
                All Articles
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedArticles.map((item) => (
                <article key={item.id} className="group flex flex-col">
                  <Link
                    href={`/journal/${item.slug}`}
                    className="block overflow-hidden bg-white border border-[#E0E0E0]"
                  >
                    <div className="relative aspect-[16/10] w-full">
                      <MediaImage
                        asset={item.cover}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                  </Link>
                  <div className="mt-4 space-y-2">
                    <p className="text-xs text-[#666666]">
                      <span className="font-semibold text-[#CC0000]">
                        {item.category}
                      </span>
                      {" · "}
                      {item.readingTime}
                    </p>
                    <h3 className="font-sans text-lg font-semibold text-[#0A0A0A] leading-snug">
                      <Link
                        href={`/journal/${item.slug}`}
                        className="hover:text-[#CC0000] transition-colors"
                      >
                        {item.title}
                      </Link>
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
