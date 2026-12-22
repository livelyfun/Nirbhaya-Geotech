"use client";

import { ArrowDown, ArrowUp, Edit3, Plus, Search, Trash2, X } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import type { Article, ArticleBlock, ArticleCategory } from "@/types/cms";
import { ImagePickerField } from "./ImagePickerField";
import { PaginationBar } from "./PaginationBar";
import type { PaginatedResult } from "./types";

const CATEGORIES: ArticleCategory[] = [
  "Ground & Foundations",
  "Design & Build",
  "Case Notes",
  "Local Guides",
  "Lab & Materials",
];

type ArticleFormState = Omit<Article, "id">;

const EMPTY_ARTICLE: ArticleFormState = {
  slug: "",
  title: "",
  excerpt: "",
  category: "Ground & Foundations",
  tags: ["Soil Testing", "Jhapa"],
  publishedAt: new Date().toISOString().slice(0, 10),
  readingTime: "5 min read",
  authorName: "Er. Ankit Dahal",
  authorRole: "Managing Director & Principal Engineer",
  cover: {
    url: "/images/projects/urban-infill-residence.jpg",
    publicId: "nirbhaya/projects/urban-infill-residence",
    alt: "Groundwork practice journal cover",
    width: 1920,
    height: 1080,
  },
  featured: false,
  body: [
    {
      type: "paragraph",
      text: "Write the opening field note or technical explanation here.",
    },
  ],
  relatedProjectSlug: "",
  relatedServiceSlugs: ["soil-testing-reporting"],
  seo: {
    title: "",
    description: "",
  },
};

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

interface ArticlesPanelProps {
  onToast: (message: string, type?: "success" | "error") => void;
}

export function ArticlesPanel({ onToast }: ArticlesPanelProps) {
  const [data, setData] = useState<PaginatedResult<Article>>({
    items: [],
    total: 0,
    page: 1,
    limit: 6,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [featuredFilter, setFeaturedFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [refreshTick, setRefreshTick] = useState(0);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState<ArticleFormState>(EMPTY_ARTICLE);
  const [tagsInput, setTagsInput] = useState("");
  const [serviceSlugsInput, setServiceSlugsInput] = useState("");
  const [saving, setSaving] = useState(false);

  const reloadArticles = () => setRefreshTick((t) => t + 1);

  useEffect(() => {
    let cancelled = false;
    const params = new URLSearchParams({ page: String(page), limit: "6" });
    if (categoryFilter !== "All") params.set("category", categoryFilter);
    if (featuredFilter !== "all") params.set("featured", featuredFilter);
    if (query.trim()) params.set("q", query.trim());

    fetch(`/api/cms/articles?${params.toString()}`)
      .then((res) => res.json().then((json) => ({ ok: res.ok, json })))
      .then(({ ok, json }) => {
        if (!cancelled && ok) setData(json as PaginatedResult<Article>);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [page, categoryFilter, featuredFilter, query, refreshTick]);

  const startCreate = () => {
    setEditingId(null);
    setCreating(true);
    setForm(EMPTY_ARTICLE);
    setTagsInput(EMPTY_ARTICLE.tags.join(", "));
    setServiceSlugsInput((EMPTY_ARTICLE.relatedServiceSlugs ?? []).join(", "));
  };

  const startEdit = (a: Article) => {
    setCreating(false);
    setEditingId(a.id);
    setForm({
      slug: a.slug,
      title: a.title,
      excerpt: a.excerpt,
      category: a.category,
      tags: a.tags,
      publishedAt: a.publishedAt,
      readingTime: a.readingTime,
      authorName: a.authorName,
      authorRole: a.authorRole,
      cover: a.cover,
      featured: a.featured,
      body: a.body,
      relatedProjectSlug: a.relatedProjectSlug ?? "",
      relatedServiceSlugs: a.relatedServiceSlugs ?? [],
      seo: a.seo,
    });
    setTagsInput(a.tags.join(", "));
    setServiceSlugsInput((a.relatedServiceSlugs ?? []).join(", "));
  };

  const addBlock = (type: ArticleBlock["type"]) => {
    let nextBlock: ArticleBlock;
    if (type === "heading") nextBlock = { type: "heading", text: "" };
    else if (type === "list") nextBlock = { type: "list", items: [""] };
    else if (type === "quote")
      nextBlock = { type: "quote", text: "", attribution: "" };
    else if (type === "figure")
      nextBlock = {
        type: "figure",
        asset: {
          url: "/images/service-lab.png",
          publicId: "nirbhaya/images/service-lab",
          alt: "Engineering figure",
          width: 1200,
          height: 896,
        },
        caption: "",
      };
    else nextBlock = { type: "paragraph", text: "" };

    setForm((prev) => ({ ...prev, body: [...prev.body, nextBlock] }));
  };

  const moveBlock = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= form.body.length) return;
    const copy = [...form.body];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    setForm({ ...form, body: copy });
  };

  const updateBlock = (index: number, updated: ArticleBlock) => {
    const copy = [...form.body];
    copy[index] = updated;
    setForm({ ...form, body: copy });
  };

  const removeBlock = (index: number) => {
    setForm((prev) => ({
      ...prev,
      body: prev.body.filter((_, i) => i !== index),
    }));
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const cleanedBody = form.body.filter((block) => {
        if (block.type === "list") return block.items.some((i) => i.trim());
        if (block.type === "figure") return Boolean(block.asset.url.trim());
        return Boolean(block.text.trim());
      });

      const payload: ArticleFormState = {
        ...form,
        slug: form.slug.trim() || slugify(form.title),
        tags: tagsInput
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        relatedServiceSlugs: serviceSlugsInput
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        relatedProjectSlug: form.relatedProjectSlug?.trim() || undefined,
        body: cleanedBody.map((b) =>
          b.type === "list"
            ? { ...b, items: b.items.map((x) => x.trim()).filter(Boolean) }
            : b
        ),
        seo: {
          title: form.seo.title.trim() || form.title,
          description: form.seo.description.trim() || form.excerpt,
        },
      };

      const url = editingId
        ? `/api/cms/articles/${editingId}`
        : "/api/cms/articles";
      const method = editingId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        onToast(json.error || "Failed to save article.", "error");
        return;
      }

      onToast(
        editingId ? "Article updated and revalidated." : "Article published.",
        "success"
      );
      setCreating(false);
      setEditingId(null);
      reloadArticles();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (a: Article) => {
    if (!window.confirm(`Delete article "${a.title}"?`)) return;
    const res = await fetch(`/api/cms/articles/${a.id}`, { method: "DELETE" });
    if (!res.ok) {
      onToast("Failed to delete article.", "error");
      return;
    }
    onToast("Article deleted.", "success");
    reloadArticles();
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#E0E0E0] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-semibold text-[#0A0A0A]">
            Groundwork Journal Articles
          </h2>
          <p className="text-xs text-[#666666]">
            Write field notes, technical guides and case notes using the
            structured block editor.
          </p>
        </div>

        <button
          type="button"
          onClick={startCreate}
          className="inline-flex items-center gap-1.5 bg-[#E10600] hover:bg-[#B80400] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-white shrink-0"
        >
          <Plus className="h-4 w-4" />
          New Article
        </button>
      </div>

      {(creating || editingId) && (
        <form
          onSubmit={handleSave}
          className="bg-white border border-[#0A0A0A] p-6 space-y-5"
        >
          <div className="flex items-center justify-between border-b border-[#E0E0E0] pb-3">
            <h3 className="font-sans text-base font-semibold text-[#0A0A0A]">
              {editingId ? "Edit Journal Article" : "Publish New Article"}
            </h3>
            <button
              type="button"
              onClick={() => {
                setCreating(false);
                setEditingId(null);
              }}
              className="p-1 text-[#666666] hover:text-[#0A0A0A]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">
                Article Title *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => {
                  const title = e.target.value;
                  setForm((prev) => ({
                    ...prev,
                    title,
                    slug:
                      !editingId && !prev.slug ? slugify(title) : prev.slug,
                  }));
                }}
                className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">
                URL Slug *
              </label>
              <input
                type="text"
                required
                value={form.slug}
                onChange={(e) =>
                  setForm({ ...form, slug: slugify(e.target.value) })
                }
                className="w-full border border-[#C8C8C8] px-3 py-2 font-mono text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">
                Category
              </label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({
                    ...form,
                    category: e.target.value as ArticleCategory,
                  })
                }
                className="w-full border border-[#C8C8C8] bg-white px-3 py-2 text-sm"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Published Date *
                </label>
                <input
                  type="date"
                  required
                  value={form.publishedAt}
                  onChange={(e) =>
                    setForm({ ...form, publishedAt: e.target.value })
                  }
                  className="w-full border border-[#C8C8C8] px-2 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Reading Time *
                </label>
                <input
                  type="text"
                  required
                  value={form.readingTime}
                  onChange={(e) =>
                    setForm({ ...form, readingTime: e.target.value })
                  }
                  className="w-full border border-[#C8C8C8] px-2 py-2 text-xs"
                />
              </div>
              <label className="flex items-center gap-1.5 pt-6 text-xs font-semibold">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) =>
                    setForm({ ...form, featured: e.target.checked })
                  }
                />
                Lead Story
              </label>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">
                Author Name *
              </label>
              <input
                type="text"
                required
                value={form.authorName}
                onChange={(e) =>
                  setForm({ ...form, authorName: e.target.value })
                }
                className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">
                Author Role *
              </label>
              <input
                type="text"
                required
                value={form.authorRole}
                onChange={(e) =>
                  setForm({ ...form, authorRole: e.target.value })
                }
                className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">
                Tags (comma-separated)
              </label>
              <input
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">
                Related Service Slugs (comma-separated)
              </label>
              <input
                type="text"
                value={serviceSlugsInput}
                onChange={(e) => setServiceSlugsInput(e.target.value)}
                className="w-full border border-[#C8C8C8] px-3 py-2 font-mono text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">
              Excerpt *
            </label>
            <textarea
              rows={2}
              required
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
            />
          </div>

          <ImagePickerField
            label="Article Cover Image"
            value={form.cover}
            onChange={(cover) => setForm({ ...form, cover })}
            folder="nirbhaya/journal"
          />

          {/* Structured Block Editor */}
          <div className="border-t border-[#E0E0E0] pt-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.08em]">
                Structured Article Body ({form.body.length} blocks)
              </span>
              <div className="flex flex-wrap gap-1.5">
                {(
                  ["heading", "paragraph", "list", "quote", "figure"] as const
                ).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => addBlock(t)}
                    className="border border-[#0A0A0A] bg-white hover:bg-[#0A0A0A] hover:text-white px-2.5 py-1 text-[11px] font-semibold uppercase transition-colors"
                  >
                    + {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {form.body.map((block, idx) => (
                <div
                  key={idx}
                  className="border border-[#E0E0E0] bg-[#FAFAFA] p-3.5 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold uppercase text-[#CC0000]">
                      Block {idx + 1}: {block.type}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => moveBlock(idx, -1)}
                        disabled={idx === 0}
                        className="p-1 text-[#666666] hover:text-[#0A0A0A] disabled:opacity-30"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveBlock(idx, 1)}
                        disabled={idx === form.body.length - 1}
                        className="p-1 text-[#666666] hover:text-[#0A0A0A] disabled:opacity-30"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeBlock(idx)}
                        className="p-1 text-[#CC0000]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {block.type === "heading" && (
                    <input
                      type="text"
                      value={block.text}
                      onChange={(e) =>
                        updateBlock(idx, { type: "heading", text: e.target.value })
                      }
                      placeholder="Section heading..."
                      className="w-full border border-[#C8C8C8] bg-white px-3 py-1.5 text-sm font-semibold"
                    />
                  )}

                  {block.type === "paragraph" && (
                    <textarea
                      rows={3}
                      value={block.text}
                      onChange={(e) =>
                        updateBlock(idx, {
                          type: "paragraph",
                          text: e.target.value,
                        })
                      }
                      placeholder="Paragraph copy..."
                      className="w-full border border-[#C8C8C8] bg-white px-3 py-1.5 text-sm"
                    />
                  )}

                  {block.type === "list" && (
                    <textarea
                      rows={3}
                      value={block.items.join("\n")}
                      onChange={(e) =>
                        updateBlock(idx, {
                          type: "list",
                          items: e.target.value.split("\n"),
                        })
                      }
                      placeholder="One bullet item per line..."
                      className="w-full border border-[#C8C8C8] bg-white px-3 py-1.5 text-xs"
                    />
                  )}

                  {block.type === "quote" && (
                    <div className="space-y-2">
                      <textarea
                        rows={2}
                        value={block.text}
                        onChange={(e) =>
                          updateBlock(idx, {
                            ...block,
                            text: e.target.value,
                          })
                        }
                        placeholder="Pull-quote text..."
                        className="w-full border border-[#C8C8C8] bg-white px-3 py-1.5 text-sm"
                      />
                      <input
                        type="text"
                        value={block.attribution ?? ""}
                        onChange={(e) =>
                          updateBlock(idx, {
                            ...block,
                            attribution: e.target.value,
                          })
                        }
                        placeholder="Attribution (optional)"
                        className="w-full border border-[#C8C8C8] bg-white px-3 py-1.5 text-xs"
                      />
                    </div>
                  )}

                  {block.type === "figure" && (
                    <div className="space-y-2">
                      <ImagePickerField
                        label="Figure Image"
                        value={block.asset}
                        onChange={(asset) =>
                          updateBlock(idx, { ...block, asset })
                        }
                        folder="nirbhaya/journal"
                      />
                      <input
                        type="text"
                        value={block.caption ?? ""}
                        onChange={(e) =>
                          updateBlock(idx, {
                            ...block,
                            caption: e.target.value,
                          })
                        }
                        placeholder="Figure caption (optional)"
                        className="w-full border border-[#C8C8C8] bg-white px-3 py-1.5 text-xs"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* SEO Metadata */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#E0E0E0] pt-4">
            <div>
              <label className="block text-xs font-semibold mb-1">
                SEO Title (defaults to Article Title)
              </label>
              <input
                type="text"
                value={form.seo.title}
                onChange={(e) =>
                  setForm({
                    ...form,
                    seo: { ...form.seo, title: e.target.value },
                  })
                }
                className="w-full border border-[#C8C8C8] px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                SEO Meta Description
              </label>
              <input
                type="text"
                value={form.seo.description}
                onChange={(e) =>
                  setForm({
                    ...form,
                    seo: { ...form.seo, description: e.target.value },
                  })
                }
                className="w-full border border-[#C8C8C8] px-3 py-2 text-xs"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setCreating(false);
                setEditingId(null);
              }}
              className="border border-[#C8C8C8] px-4 py-2 text-xs font-semibold text-[#383838]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="bg-[#E10600] hover:bg-[#B80400] px-5 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-white disabled:opacity-60"
            >
              {saving ? "Saving..." : editingId ? "Save Changes" : "Publish Article"}
            </button>
          </div>
        </form>
      )}

      <div className="bg-white border border-[#E0E0E0] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by category"
              className="border border-[#C8C8C8] bg-white px-3 py-1.5 text-xs"
            >
              <option value="All">All Categories</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              value={featuredFilter}
              onChange={(e) => {
                setFeaturedFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by featured"
              className="border border-[#C8C8C8] bg-white px-3 py-1.5 text-xs"
            >
              <option value="all">All Articles</option>
              <option value="true">Lead Story Only</option>
              <option value="false">Standard Only</option>
            </select>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="h-3.5 w-3.5 text-[#666666] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search title, tag, slug..."
              className="w-full border border-[#C8C8C8] pl-8 pr-3 py-1.5 text-xs"
            />
          </div>
        </div>

        {loading ? (
          <p className="text-xs text-[#666666] py-6">Loading articles...</p>
        ) : data.items.length === 0 ? (
          <p className="text-xs text-[#666666] py-6">
            No articles match the active filters.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-y border-[#E0E0E0] text-[#666666] uppercase tracking-[0.06em]">
                  <th className="py-2.5 pr-4">Article</th>
                  <th className="py-2.5 pr-4">Category</th>
                  <th className="py-2.5 pr-4">Published</th>
                  <th className="py-2.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E0E0]">
                {data.items.map((a) => (
                  <tr key={a.id}>
                    <td className="py-3 pr-4">
                      <p className="font-semibold text-[#0A0A0A]">{a.title}</p>
                      <p className="font-mono text-[11px] text-[#666666]">
                        /journal/{a.slug}
                      </p>
                    </td>
                    <td className="py-3 pr-4 font-semibold text-[#CC0000]">
                      {a.category}
                    </td>
                    <td className="py-3 pr-4 font-mono text-[#383838]">
                      {a.publishedAt}
                    </td>
                    <td className="py-3 text-right whitespace-nowrap space-x-2">
                      <button
                        type="button"
                        onClick={() => startEdit(a)}
                        className="inline-flex items-center gap-1 border border-[#C8C8C8] px-2.5 py-1 hover:border-[#0A0A0A]"
                      >
                        <Edit3 className="h-3 w-3" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(a)}
                        className="inline-flex items-center gap-1 border border-[#C8C8C8] px-2.5 py-1 text-[#CC0000] hover:border-[#CC0000]"
                      >
                        <Trash2 className="h-3 w-3" />
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <PaginationBar
          page={data.page}
          totalPages={data.totalPages}
          total={data.total}
          limit={data.limit}
          itemLabel="articles"
          onPageChange={setPage}
        />
      </div>
    </div>
  );
}
