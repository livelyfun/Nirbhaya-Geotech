"use client";

import { Edit3, Plus, Search, Trash2, X } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import type { Project, ProjectSector } from "@/types/cms";
import { ImagePickerField } from "./ImagePickerField";
import { PaginationBar } from "./PaginationBar";
import type { PaginatedResult } from "./types";

const SECTORS: ProjectSector[] = [
  "Residential",
  "Commercial",
  "Hospitality",
  "Institutional",
  "Infrastructure",
];

type ProjectFormState = Omit<Project, "id">;

const EMPTY_PROJECT: ProjectFormState = {
  slug: "",
  title: "",
  client: "",
  location: "Birtamode, Jhapa",
  sector: "Residential",
  year: String(new Date().getFullYear()),
  featured: false,
  scope: "Architecture · Structural Design · 3D Visualization",
  services: ["Architectural Planning", "Structural Analysis"],
  summary: "",
  challenge: "",
  methodology: "",
  outcome: "",
  standards: ["NBC 105:2020", "IS 456:2000"],
  keyFindings: [
    { parameter: "Building Type", value: "Residential" },
    { parameter: "Scope", value: "Architecture & Structure" },
  ],
  image: {
    url: "/images/projects/contemporary-villa.jpg",
    publicId: "nirbhaya/projects/contemporary-villa",
    alt: "Nirbhaya Geotech architectural project",
    width: 1920,
    height: 1080,
  },
};

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

interface ProjectsPanelProps {
  onToast: (message: string, type?: "success" | "error") => void;
}

export function ProjectsPanel({ onToast }: ProjectsPanelProps) {
  const [data, setData] = useState<PaginatedResult<Project>>({
    items: [],
    total: 0,
    page: 1,
    limit: 6,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [sectorFilter, setSectorFilter] = useState("All");
  const [featuredFilter, setFeaturedFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [refreshTick, setRefreshTick] = useState(0);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState<ProjectFormState>(EMPTY_PROJECT);
  const [servicesInput, setServicesInput] = useState("");
  const [standardsInput, setStandardsInput] = useState("");
  const [saving, setSaving] = useState(false);

  const reloadProjects = () => setRefreshTick((t) => t + 1);

  useEffect(() => {
    let cancelled = false;
    const params = new URLSearchParams({
      page: String(page),
      limit: "6",
    });
    if (sectorFilter !== "All") params.set("sector", sectorFilter);
    if (featuredFilter !== "all") params.set("featured", featuredFilter);
    if (query.trim()) params.set("q", query.trim());

    fetch(`/api/cms/projects?${params.toString()}`)
      .then((res) => res.json().then((json) => ({ ok: res.ok, json })))
      .then(({ ok, json }) => {
        if (!cancelled && ok) setData(json as PaginatedResult<Project>);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [page, sectorFilter, featuredFilter, query, refreshTick]);

  const startCreate = () => {
    setEditingId(null);
    setCreating(true);
    setForm(EMPTY_PROJECT);
    setServicesInput(EMPTY_PROJECT.services.join(", "));
    setStandardsInput(EMPTY_PROJECT.standards.join(", "));
  };

  const startEdit = (p: Project) => {
    setCreating(false);
    setEditingId(p.id);
    setForm({
      slug: p.slug,
      title: p.title,
      client: p.client,
      location: p.location,
      sector: p.sector,
      year: p.year,
      featured: p.featured,
      scope: p.scope,
      services: p.services,
      summary: p.summary,
      challenge: p.challenge,
      methodology: p.methodology,
      outcome: p.outcome,
      standards: p.standards,
      keyFindings: p.keyFindings,
      image: p.image,
    });
    setServicesInput(p.services.join(", "));
    setStandardsInput(p.standards.join(", "));
  };

  const closeEditor = () => {
    setCreating(false);
    setEditingId(null);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload: ProjectFormState = {
        ...form,
        slug: form.slug.trim() || slugify(form.title),
        services: servicesInput
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        standards: standardsInput
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        keyFindings: form.keyFindings.filter(
          (kf) => kf.parameter.trim() && kf.value.trim()
        ),
      };

      const url = editingId
        ? `/api/cms/projects/${editingId}`
        : "/api/cms/projects";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        onToast(json.error || "Failed to save project.", "error");
        return;
      }

      onToast(
        editingId ? "Project updated and revalidated." : "Project created.",
        "success"
      );
      closeEditor();
      reloadProjects();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (p: Project) => {
    if (!window.confirm(`Delete project "${p.title}"? This cannot be undone.`)) {
      return;
    }
    const res = await fetch(`/api/cms/projects/${p.id}`, { method: "DELETE" });
    if (!res.ok) {
      onToast("Failed to delete project.", "error");
      return;
    }
    onToast("Project deleted.", "success");
    reloadProjects();
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#E0E0E0] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-semibold text-[#0A0A0A]">
            Projects &amp; Case Studies
          </h2>
          <p className="text-xs text-[#666666]">
            Create, filter, edit and feature architectural &amp; engineering
            projects shown on the public portfolio.
          </p>
        </div>

        <button
          type="button"
          onClick={startCreate}
          className="inline-flex items-center gap-1.5 bg-[#E10600] hover:bg-[#B80400] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-white shrink-0"
        >
          <Plus className="h-4 w-4" />
          New Project
        </button>
      </div>

      {(creating || editingId) && (
        <form
          onSubmit={handleSave}
          className="bg-white border border-[#0A0A0A] p-6 space-y-5"
        >
          <div className="flex items-center justify-between border-b border-[#E0E0E0] pb-3">
            <h3 className="font-sans text-base font-semibold text-[#0A0A0A]">
              {editingId ? "Edit Case Study" : "Create New Case Study"}
            </h3>
            <button
              type="button"
              onClick={closeEditor}
              className="p-1 text-[#666666] hover:text-[#0A0A0A]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">
                Project Title *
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
                URL Slug * (lowercase-with-hyphens)
              </label>
              <input
                type="text"
                required
                value={form.slug}
                onChange={(e) =>
                  setForm({ ...form, slug: slugify(e.target.value) })
                }
                placeholder="birtamode-commercial-complex"
                className="w-full border border-[#C8C8C8] px-3 py-2 font-mono text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Client *</label>
              <input
                type="text"
                required
                value={form.client}
                onChange={(e) => setForm({ ...form, client: e.target.value })}
                className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">
                Location *
              </label>
              <input
                type="text"
                required
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Sector</label>
              <select
                value={form.sector}
                onChange={(e) =>
                  setForm({ ...form, sector: e.target.value as ProjectSector })
                }
                className="w-full border border-[#C8C8C8] bg-white px-3 py-2 text-sm"
              >
                {SECTORS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Year *</label>
                <input
                  type="text"
                  required
                  value={form.year}
                  onChange={(e) => setForm({ ...form, year: e.target.value })}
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
                Featured on Home
              </label>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">Scope *</label>
              <input
                type="text"
                required
                value={form.scope}
                onChange={(e) => setForm({ ...form, scope: e.target.value })}
                className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">
                Services (comma-separated)
              </label>
              <input
                type="text"
                value={servicesInput}
                onChange={(e) => setServicesInput(e.target.value)}
                className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">
                Standards (comma-separated)
              </label>
              <input
                type="text"
                value={standardsInput}
                onChange={(e) => setStandardsInput(e.target.value)}
                className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
              />
            </div>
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">
                Site Context / Challenge *
              </label>
              <textarea
                rows={4}
                required
                value={form.challenge}
                onChange={(e) =>
                  setForm({ ...form, challenge: e.target.value })
                }
                className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Methodology *
              </label>
              <textarea
                rows={4}
                required
                value={form.methodology}
                onChange={(e) =>
                  setForm({ ...form, methodology: e.target.value })
                }
                className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Outcome *
              </label>
              <textarea
                rows={4}
                required
                value={form.outcome}
                onChange={(e) => setForm({ ...form, outcome: e.target.value })}
                className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
              />
            </div>
          </div>

          {/* Key Findings Row Builder */}
          <div className="space-y-2 border-t border-[#E0E0E0] pt-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.08em]">
                Key Findings / Specs
              </span>
              <button
                type="button"
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    keyFindings: [
                      ...prev.keyFindings,
                      { parameter: "", value: "" },
                    ],
                  }))
                }
                className="text-xs font-semibold text-[#CC0000] hover:underline"
              >
                + Add Row
              </button>
            </div>
            <div className="space-y-2">
              {form.keyFindings.map((kf, idx) => (
                <div key={idx} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Parameter (e.g. SBC)"
                    value={kf.parameter}
                    onChange={(e) => {
                      const next = [...form.keyFindings];
                      next[idx] = { ...next[idx], parameter: e.target.value };
                      setForm({ ...form, keyFindings: next });
                    }}
                    className="flex-1 border border-[#C8C8C8] px-3 py-1.5 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Value (e.g. 165 kPa)"
                    value={kf.value}
                    onChange={(e) => {
                      const next = [...form.keyFindings];
                      next[idx] = { ...next[idx], value: e.target.value };
                      setForm({ ...form, keyFindings: next });
                    }}
                    className="flex-1 border border-[#C8C8C8] px-3 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        keyFindings: prev.keyFindings.filter(
                          (_, i) => i !== idx
                        ),
                      }))
                    }
                    className="border border-[#C8C8C8] px-2.5 text-xs text-[#666666] hover:text-[#CC0000]"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>

          <ImagePickerField
            label="Project Cover Image"
            value={form.image}
            onChange={(image) => setForm({ ...form, image })}
            folder="nirbhaya/projects"
          />

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={closeEditor}
              className="border border-[#C8C8C8] px-4 py-2 text-xs font-semibold text-[#383838]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="bg-[#E10600] hover:bg-[#B80400] px-5 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-white disabled:opacity-60"
            >
              {saving ? "Saving..." : editingId ? "Save Changes" : "Publish Project"}
            </button>
          </div>
        </form>
      )}

      {/* Filter Toolbar & Table */}
      <div className="bg-white border border-[#E0E0E0] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={sectorFilter}
              onChange={(e) => {
                setSectorFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by sector"
              className="border border-[#C8C8C8] bg-white px-3 py-1.5 text-xs"
            >
              <option value="All">All Sectors</option>
              {SECTORS.map((s) => (
                <option key={s} value={s}>
                  {s}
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
              <option value="all">All Visibility</option>
              <option value="true">Featured Only</option>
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
              placeholder="Search title, slug, location..."
              className="w-full border border-[#C8C8C8] pl-8 pr-3 py-1.5 text-xs"
            />
          </div>
        </div>

        {loading ? (
          <p className="text-xs text-[#666666] py-6">Loading projects...</p>
        ) : data.items.length === 0 ? (
          <p className="text-xs text-[#666666] py-6">
            No projects match the active filters.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-y border-[#E0E0E0] text-[#666666] uppercase tracking-[0.06em]">
                  <th className="py-2.5 pr-4">Project</th>
                  <th className="py-2.5 pr-4">Sector</th>
                  <th className="py-2.5 pr-4">Location / Year</th>
                  <th className="py-2.5 pr-4">Featured</th>
                  <th className="py-2.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E0E0]">
                {data.items.map((p) => (
                  <tr key={p.id}>
                    <td className="py-3 pr-4">
                      <p className="font-semibold text-[#0A0A0A]">{p.title}</p>
                      <p className="font-mono text-[11px] text-[#666666]">
                        /projects/{p.slug}
                      </p>
                    </td>
                    <td className="py-3 pr-4 font-semibold text-[#CC0000]">
                      {p.sector}
                    </td>
                    <td className="py-3 pr-4 text-[#383838]">
                      {p.location} · {p.year}
                    </td>
                    <td className="py-3 pr-4">
                      {p.featured ? (
                        <span className="bg-[#E10600]/10 text-[#CC0000] px-2 py-0.5 font-mono text-[10px]">
                          FEATURED
                        </span>
                      ) : (
                        <span className="text-[#666666]">Standard</span>
                      )}
                    </td>
                    <td className="py-3 text-right whitespace-nowrap space-x-2">
                      <button
                        type="button"
                        onClick={() => startEdit(p)}
                        className="inline-flex items-center gap-1 border border-[#C8C8C8] px-2.5 py-1 hover:border-[#0A0A0A]"
                      >
                        <Edit3 className="h-3 w-3" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(p)}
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
          itemLabel="projects"
          onPageChange={setPage}
        />
      </div>
    </div>
  );
}
