"use client";

import { Edit3, Plus, Search, Trash2, X } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import type { Service } from "@/types/cms";
import { ImagePickerField } from "./ImagePickerField";
import { PaginationBar } from "./PaginationBar";
import type { PaginatedResult } from "./types";

const ICON_OPTIONS: Service["iconName"][] = [
  "soil",
  "structure",
  "planning",
  "construction",
  "architecture",
  "interior",
  "estimate",
  "valuation",
  "survey",
];

type ServiceFormState = Omit<Service, "id">;

const EMPTY_SERVICE: ServiceFormState = {
  index: "10",
  slug: "",
  title: "",
  shortTitle: "",
  summary: "",
  description: "",
  iconName: "soil",
  featured: true,
  standards: ["NBC 105:2020"],
  fieldMethods: ["Site inspection and technical assessment"],
  deliverables: ["Signed engineering report"],
  equipmentUsed: ["Calibrated field & laboratory instruments"],
  idealFor: ["Residential and commercial projects"],
  image: {
    url: "/images/service-lab.png",
    publicId: "nirbhaya/images/service-lab",
    alt: "Nirbhaya Geotech engineering service",
    width: 1200,
    height: 896,
  },
};

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

interface ServicesPanelProps {
  onToast: (message: string, type?: "success" | "error") => void;
}

export function ServicesPanel({ onToast }: ServicesPanelProps) {
  const [data, setData] = useState<PaginatedResult<Service>>({
    items: [],
    total: 0,
    page: 1,
    limit: 6,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [featuredFilter, setFeaturedFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [refreshTick, setRefreshTick] = useState(0);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState<ServiceFormState>(EMPTY_SERVICE);
  const [standardsText, setStandardsText] = useState("");
  const [methodsText, setMethodsText] = useState("");
  const [deliverablesText, setDeliverablesText] = useState("");
  const [equipmentText, setEquipmentText] = useState("");
  const [idealForText, setIdealForText] = useState("");
  const [saving, setSaving] = useState(false);

  const reloadServices = () => setRefreshTick((t) => t + 1);

  useEffect(() => {
    let cancelled = false;
    const params = new URLSearchParams({ page: String(page), limit: "6" });
    if (featuredFilter !== "all") params.set("featured", featuredFilter);
    if (query.trim()) params.set("q", query.trim());

    fetch(`/api/cms/services?${params.toString()}`)
      .then((res) => res.json().then((json) => ({ ok: res.ok, json })))
      .then(({ ok, json }) => {
        if (!cancelled && ok) setData(json as PaginatedResult<Service>);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [page, featuredFilter, query, refreshTick]);

  const hydrateLists = (s: ServiceFormState) => {
    setStandardsText(s.standards.join(", "));
    setMethodsText(s.fieldMethods.join("\n"));
    setDeliverablesText(s.deliverables.join("\n"));
    setEquipmentText(s.equipmentUsed.join("\n"));
    setIdealForText(s.idealFor.join("\n"));
  };

  const startCreate = () => {
    setEditingId(null);
    setCreating(true);
    setForm(EMPTY_SERVICE);
    hydrateLists(EMPTY_SERVICE);
  };

  const startEdit = (s: Service) => {
    setCreating(false);
    setEditingId(s.id);
    const next: ServiceFormState = {
      index: s.index,
      slug: s.slug,
      title: s.title,
      shortTitle: s.shortTitle,
      summary: s.summary,
      description: s.description,
      iconName: s.iconName,
      featured: s.featured,
      standards: s.standards,
      fieldMethods: s.fieldMethods,
      deliverables: s.deliverables,
      equipmentUsed: s.equipmentUsed,
      idealFor: s.idealFor,
      image: s.image,
    };
    setForm(next);
    hydrateLists(next);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const splitLines = (t: string) =>
        t
          .split("\n")
          .map((x) => x.trim())
          .filter(Boolean);

      const payload: ServiceFormState = {
        ...form,
        slug: form.slug.trim() || slugify(form.title),
        standards: standardsText
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean),
        fieldMethods: splitLines(methodsText),
        deliverables: splitLines(deliverablesText),
        equipmentUsed: splitLines(equipmentText),
        idealFor: splitLines(idealForText),
      };

      const url = editingId
        ? `/api/cms/services/${editingId}`
        : "/api/cms/services";
      const method = editingId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        onToast(json.error || "Failed to save service.", "error");
        return;
      }

      onToast(
        editingId ? "Service updated and revalidated." : "Service created.",
        "success"
      );
      setCreating(false);
      setEditingId(null);
      reloadServices();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (s: Service) => {
    if (!window.confirm(`Delete service "${s.title}"?`)) return;
    const res = await fetch(`/api/cms/services/${s.id}`, { method: "DELETE" });
    if (!res.ok) {
      onToast("Failed to delete service.", "error");
      return;
    }
    onToast("Service deleted.", "success");
    reloadServices();
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#E0E0E0] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-semibold text-[#0A0A0A]">
            Engineering &amp; Design Services
          </h2>
          <p className="text-xs text-[#666666]">
            Manage practice disciplines, technical deliverables, equipment, and
            applicable codes.
          </p>
        </div>

        <button
          type="button"
          onClick={startCreate}
          className="inline-flex items-center gap-1.5 bg-[#E10600] hover:bg-[#B80400] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-white shrink-0"
        >
          <Plus className="h-4 w-4" />
          New Service
        </button>
      </div>

      {(creating || editingId) && (
        <form
          onSubmit={handleSave}
          className="bg-white border border-[#0A0A0A] p-6 space-y-5"
        >
          <div className="flex items-center justify-between border-b border-[#E0E0E0] pb-3">
            <h3 className="font-sans text-base font-semibold text-[#0A0A0A]">
              {editingId ? "Edit Service Discipline" : "Add Service Discipline"}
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

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">
                Discipline Index *
              </label>
              <input
                type="text"
                required
                value={form.index}
                onChange={(e) => setForm({ ...form, index: e.target.value })}
                placeholder="01"
                className="w-full border border-[#C8C8C8] px-3 py-2 font-mono text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">
                Short Title *
              </label>
              <input
                type="text"
                required
                value={form.shortTitle}
                onChange={(e) =>
                  setForm({ ...form, shortTitle: e.target.value })
                }
                className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Icon</label>
              <select
                value={form.iconName}
                onChange={(e) =>
                  setForm({
                    ...form,
                    iconName: e.target.value as Service["iconName"],
                  })
                }
                className="w-full border border-[#C8C8C8] bg-white px-3 py-2 text-sm"
              >
                {ICON_OPTIONS.map((ic) => (
                  <option key={ic} value={ic}>
                    {ic}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">
                Full Title *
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
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">
                Standards (comma-separated)
              </label>
              <input
                type="text"
                value={standardsText}
                onChange={(e) => setStandardsText(e.target.value)}
                className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
              />
            </div>
            <label className="flex items-center gap-2 pt-6 text-xs font-semibold">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) =>
                  setForm({ ...form, featured: e.target.checked })
                }
              />
              Featured Core Discipline
            </label>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">
              Summary *
            </label>
            <textarea
              rows={2}
              required
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">
              Full Technical Description *
            </label>
            <textarea
              rows={3}
              required
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">
                Field Methods (one per line)
              </label>
              <textarea
                rows={4}
                value={methodsText}
                onChange={(e) => setMethodsText(e.target.value)}
                className="w-full border border-[#C8C8C8] px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Deliverables (one per line)
              </label>
              <textarea
                rows={4}
                value={deliverablesText}
                onChange={(e) => setDeliverablesText(e.target.value)}
                className="w-full border border-[#C8C8C8] px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Equipment &amp; Software (one per line)
              </label>
              <textarea
                rows={3}
                value={equipmentText}
                onChange={(e) => setEquipmentText(e.target.value)}
                className="w-full border border-[#C8C8C8] px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Ideal Applications (one per line)
              </label>
              <textarea
                rows={3}
                value={idealForText}
                onChange={(e) => setIdealForText(e.target.value)}
                className="w-full border border-[#C8C8C8] px-3 py-2 text-xs"
              />
            </div>
          </div>

          <ImagePickerField
            label="Service Cover Image"
            value={form.image}
            onChange={(image) => setForm({ ...form, image })}
            folder="nirbhaya/images"
          />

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
              {saving ? "Saving..." : editingId ? "Save Changes" : "Publish Service"}
            </button>
          </div>
        </form>
      )}

      <div className="bg-white border border-[#E0E0E0] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <select
            value={featuredFilter}
            onChange={(e) => {
              setFeaturedFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by featured"
            className="border border-[#C8C8C8] bg-white px-3 py-1.5 text-xs"
          >
            <option value="all">All Disciplines</option>
            <option value="true">Core Practice Only</option>
            <option value="false">Secondary Only</option>
          </select>

          <div className="relative w-full sm:w-64">
            <Search className="h-3.5 w-3.5 text-[#666666] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search discipline or standard..."
              className="w-full border border-[#C8C8C8] pl-8 pr-3 py-1.5 text-xs"
            />
          </div>
        </div>

        {loading ? (
          <p className="text-xs text-[#666666] py-6">Loading services...</p>
        ) : data.items.length === 0 ? (
          <p className="text-xs text-[#666666] py-6">
            No service disciplines match the active filters.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-y border-[#E0E0E0] text-[#666666] uppercase tracking-[0.06em]">
                  <th className="py-2.5 pr-4">Index</th>
                  <th className="py-2.5 pr-4">Service</th>
                  <th className="py-2.5 pr-4">Standards</th>
                  <th className="py-2.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E0E0]">
                {data.items.map((s) => (
                  <tr key={s.id}>
                    <td className="py-3 pr-4 font-mono font-semibold text-[#CC0000]">
                      {s.index}
                    </td>
                    <td className="py-3 pr-4">
                      <p className="font-semibold text-[#0A0A0A]">{s.title}</p>
                      <p className="font-mono text-[11px] text-[#666666]">
                        /services/{s.slug}
                      </p>
                    </td>
                    <td className="py-3 pr-4 font-mono text-[11px] text-[#383838]">
                      {s.standards.slice(0, 3).join(" · ")}
                    </td>
                    <td className="py-3 text-right whitespace-nowrap space-x-2">
                      <button
                        type="button"
                        onClick={() => startEdit(s)}
                        className="inline-flex items-center gap-1 border border-[#C8C8C8] px-2.5 py-1 hover:border-[#0A0A0A]"
                      >
                        <Edit3 className="h-3 w-3" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(s)}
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
          itemLabel="services"
          onPageChange={setPage}
        />
      </div>
    </div>
  );
}
