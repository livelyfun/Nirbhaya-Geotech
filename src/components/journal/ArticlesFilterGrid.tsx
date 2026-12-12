"use client";

import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { MediaImage } from "@/components/ui/MediaImage";
import { formatDate } from "@/lib/formatDate";
import type { Article, ArticleCategory } from "@/types/cms";

interface ArticlesFilterGridProps {
  articles: Article[];
  categories: ArticleCategory[];
}

export function ArticlesFilterGrid({
  articles,
  categories,
}: ArticlesFilterGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ArticleCategory
  >("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === "All" || article.category === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.tags.some((tag) => tag.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [articles, selectedCategory, query]);

  return (
    <div className="space-y-10">
      {/* Underlined Editorial Filter Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 border-b border-[#E0E0E0] pb-3">
        <div
          className="flex flex-wrap items-center gap-x-6 gap-y-2"
          role="tablist"
          aria-label="Filter articles by topic"
        >
          {(["All", ...categories] as Array<"All" | ArticleCategory>).map(
            (category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`pb-2.5 text-sm font-semibold border-b-2 transition-colors ${
                    active
                      ? "border-[#E10600] text-[#0A0A0A]"
                      : "border-transparent text-[#666666] hover:text-[#0A0A0A]"
                  }`}
                >
                  {category}
                </button>
              );
            }
          )}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="h-4 w-4 text-[#666666] absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topics, tags, keywords..."
            aria-label="Search articles"
            className="w-full border-b border-[#C8C8C8] bg-transparent pl-6 pr-2 py-2 text-sm text-[#0A0A0A] placeholder:text-[#666666] focus:outline-none focus:border-[#0A0A0A]"
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-[#666666]">
        <span>
          Showing {filtered.length} of {articles.length} articles
        </span>
        {selectedCategory !== "All" || query ? (
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
            className="text-[#CC0000] font-semibold hover:underline"
          >
            Reset filters
          </button>
        ) : null}
      </div>

      {filtered.length === 0 ? (
        <div className="border-y border-[#E0E0E0] py-14 text-center">
          <p className="font-sans text-xl font-semibold text-[#0A0A0A]">
            No articles match the current filter.
          </p>
          <p className="mt-2 text-sm text-[#383838]">
            Clear your search keyword or select All to read the full journal.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filtered.map((article) => (
            <article key={article.id} className="group flex flex-col">
              <Link
                href={`/journal/${article.slug}`}
                className="block overflow-hidden bg-[#F3F3F3] border border-[#E0E0E0]"
              >
                <div className="relative aspect-[16/10] w-full">
                  <MediaImage
                    asset={article.cover}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              </Link>

              <div className="mt-5 flex-1 flex flex-col space-y-2.5">
                <p className="text-xs text-[#666666]">
                  <span className="font-semibold text-[#CC0000]">
                    {article.category}
                  </span>
                  {" · "}
                  {formatDate(article.publishedAt)}
                  {" · "}
                  {article.readingTime}
                </p>

                <h2 className="font-sans text-xl font-semibold tracking-[-0.015em] text-[#0A0A0A] leading-snug">
                  <Link
                    href={`/journal/${article.slug}`}
                    className="hover:text-[#CC0000] transition-colors"
                  >
                    {article.title}
                  </Link>
                </h2>

                <p className="text-sm text-[#383838] leading-relaxed flex-1 pt-1">
                  {article.excerpt}
                </p>

                <div className="pt-3">
                  <Link
                    href={`/journal/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A0A0A] underline underline-offset-4 decoration-[#C8C8C8] hover:decoration-[#E10600] hover:text-[#CC0000] transition-colors"
                  >
                    Read Article
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
