"use client";

import { Edit3, Plus, Search, Trash2, X } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import type { MediaAsset, TeamMember } from "@/types/cms";
import { ImagePickerField } from "./ImagePickerField";
import { PaginationBar } from "./PaginationBar";
import type { PaginatedResult } from "./types";

type TeamFormState = Omit<TeamMember, "id">;

const EMPTY_MEMBER: TeamFormState = {
  name: "",
  role: "",
  motto: "",
  credentials: "",
  experienceYears: 5,
  specialization: "",
  bio: "",
  image: undefined,
};

interface TeamPanelProps {
  onToast: (message: string, type?: "success" | "error") => void;
}

export function TeamPanel({ onToast }: TeamPanelProps) {
  const [data, setData] = useState<PaginatedResult<TeamMember>>({
    items: [],
    total: 0,
    page: 1,
    limit: 6,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [refreshTick, setRefreshTick] = useState(0);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState<TeamFormState>(EMPTY_MEMBER);
  const [usePortrait, setUsePortrait] = useState(false);
  const [saving, setSaving] = useState(false);

  const reloadTeam = () => setRefreshTick((t) => t + 1);

  useEffect(() => {
    let cancelled = false;
    const params = new URLSearchParams({ page: String(page), limit: "6" });
    if (query.trim()) params.set("q", query.trim());

    fetch(`/api/cms/team?${params.toString()}`)
      .then((res) => res.json().then((json) => ({ ok: res.ok, json })))
      .then(({ ok, json }) => {
        if (!cancelled && ok) setData(json as PaginatedResult<TeamMember>);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [page, query, refreshTick]);

  const startCreate = () => {
    setEditingId(null);
    setCreating(true);
    setForm(EMPTY_MEMBER);
    setUsePortrait(false);
  };

  const startEdit = (m: TeamMember) => {
    setCreating(false);
    setEditingId(m.id);
    setForm({
      name: m.name,
      role: m.role,
      motto: m.motto,
      credentials: m.credentials,
      experienceYears: m.experienceYears,
      specialization: m.specialization,
      bio: m.bio,
      image: m.image,
    });
    setUsePortrait(Boolean(m.image?.url));
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        image: usePortrait && form.image?.url ? form.image : null,
      };
      const url = editingId ? `/api/cms/team/${editingId}` : "/api/cms/team";
      const method = editingId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        onToast(json.error || "Failed to save team member.", "error");
        return;
      }

      onToast(
        editingId ? "Team member updated." : "Team member added.",
        "success"
      );
      setCreating(false);
      setEditingId(null);
      reloadTeam();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (m: TeamMember) => {
    if (!window.confirm(`Remove team member "${m.name}"?`)) return;
    const res = await fetch(`/api/cms/team/${m.id}`, { method: "DELETE" });
    if (!res.ok) {
      onToast("Failed to delete team member.", "error");
      return;
    }
    onToast("Team member removed.", "success");
    reloadTeam();
  };

  const portraitAsset: MediaAsset = form.image ?? {
    url: "",
    alt: `${form.name || "Team Member"} portrait`,
    width: 800,
    height: 1000,
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#E0E0E0] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-semibold text-[#0A0A0A]">
            Engineering &amp; Design Leadership
          </h2>
          <p className="text-xs text-[#666666]">
            Manage team profiles displayed on the About page. Leave portrait
            unchecked to show an architectural monogram tile.
          </p>
        </div>

        <button
          type="button"
          onClick={startCreate}
          className="inline-flex items-center gap-1.5 bg-[#E10600] hover:bg-[#B80400] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-white shrink-0"
        >
          <Plus className="h-4 w-4" />
          Add Team Member
        </button>
      </div>

      {(creating || editingId) && (
        <form
          onSubmit={handleSave}
          className="bg-white border border-[#0A0A0A] p-6 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-[#E0E0E0] pb-3">
            <h3 className="font-sans text-base font-semibold text-[#0A0A0A]">
              {editingId ? "Edit Team Member" : "Add Team Member"}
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
                Full Name *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Role *</label>
              <input
                type="text"
                required
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">
                Credentials *
              </label>
              <input
                type="text"
                required
                value={form.credentials}
                onChange={(e) =>
                  setForm({ ...form, credentials: e.target.value })
                }
                className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">
                Years Experience *
              </label>
              <input
                type="number"
                min={1}
                max={70}
                required
                value={form.experienceYears}
                onChange={(e) =>
                  setForm({
                    ...form,
                    experienceYears: Number(e.target.value) || 1,
                  })
                }
                className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">
              Working Philosophy / Motto *
            </label>
            <input
              type="text"
              required
              value={form.motto}
              onChange={(e) => setForm({ ...form, motto: e.target.value })}
              className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">
              Specialization *
            </label>
            <input
              type="text"
              required
              value={form.specialization}
              onChange={(e) =>
                setForm({ ...form, specialization: e.target.value })
              }
              className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">Bio *</label>
            <textarea
              rows={3}
              required
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
            />
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-semibold">
            <input
              type="checkbox"
              checked={usePortrait}
              onChange={(e) => setUsePortrait(e.target.checked)}
            />
            Attach Portrait Photograph (Cloudinary)
          </label>

          {usePortrait ? (
            <ImagePickerField
              label="Member Portrait"
              value={portraitAsset}
              onChange={(image) => setForm({ ...form, image })}
              folder="nirbhaya/team"
            />
          ) : null}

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
              {saving ? "Saving..." : editingId ? "Save Changes" : "Add Member"}
            </button>
          </div>
        </form>
      )}

      <div className="bg-white border border-[#E0E0E0] p-5 space-y-4">
        <div className="flex justify-end">
          <div className="relative w-full sm:w-72">
            <Search className="h-3.5 w-3.5 text-[#666666] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search name, role, specialization..."
              className="w-full border border-[#C8C8C8] pl-8 pr-3 py-1.5 text-xs"
            />
          </div>
        </div>

        {loading ? (
          <p className="text-xs text-[#666666] py-6">Loading team members...</p>
        ) : data.items.length === 0 ? (
          <p className="text-xs text-[#666666] py-6">No team members found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-y border-[#E0E0E0] text-[#666666] uppercase tracking-[0.06em]">
                  <th className="py-2.5 pr-4">Member</th>
                  <th className="py-2.5 pr-4">Role</th>
                  <th className="py-2.5 pr-4">Experience</th>
                  <th className="py-2.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E0E0]">
                {data.items.map((m) => (
                  <tr key={m.id}>
                    <td className="py-3 pr-4">
                      <p className="font-semibold text-[#0A0A0A]">{m.name}</p>
                      <p className="text-[11px] text-[#666666]">
                        {m.credentials}
                      </p>
                    </td>
                    <td className="py-3 pr-4 text-[#CC0000] font-semibold">
                      {m.role}
                    </td>
                    <td className="py-3 pr-4 font-mono text-[#383838]">
                      {m.experienceYears}+ yrs
                    </td>
                    <td className="py-3 text-right whitespace-nowrap space-x-2">
                      <button
                        type="button"
                        onClick={() => startEdit(m)}
                        className="inline-flex items-center gap-1 border border-[#C8C8C8] px-2.5 py-1 hover:border-[#0A0A0A]"
                      >
                        <Edit3 className="h-3 w-3" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(m)}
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
          itemLabel="team members"
          onPageChange={setPage}
        />
      </div>
    </div>
  );
}
