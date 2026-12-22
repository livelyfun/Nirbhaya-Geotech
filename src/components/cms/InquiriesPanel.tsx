"use client";

import { Eye, Search, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { PaginationBar } from "./PaginationBar";
import type { InquiryRecord, PaginatedResult } from "./types";

const STATUSES: Array<"all" | InquiryRecord["status"]> = [
  "all",
  "new",
  "reviewed",
  "quoted",
  "archived",
];

const SECTORS = [
  "All",
  "Residential",
  "Commercial",
  "Hospitality",
  "Institutional",
  "Infrastructure",
  "Other",
];

interface InquiriesPanelProps {
  onToast: (message: string, type?: "success" | "error") => void;
}

export function InquiriesPanel({ onToast }: InquiriesPanelProps) {
  const [data, setData] = useState<PaginatedResult<InquiryRecord>>({
    items: [],
    total: 0,
    page: 1,
    limit: 8,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [sectorFilter, setSectorFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [refreshTick, setRefreshTick] = useState(0);

  const [active, setActive] = useState<InquiryRecord | null>(null);
  const [editStatus, setEditStatus] = useState<InquiryRecord["status"]>("new");
  const [editNotes, setEditNotes] = useState("");
  const [saving, setSaving] = useState(false);

  const reloadInquiries = () => setRefreshTick((t) => t + 1);

  useEffect(() => {
    let cancelled = false;
    const params = new URLSearchParams({ page: String(page), limit: "8" });
    if (statusFilter !== "all") params.set("status", statusFilter);
    if (sectorFilter !== "All") params.set("sector", sectorFilter);
    if (query.trim()) params.set("q", query.trim());

    fetch(`/api/inquiries?${params.toString()}`)
      .then((res) => res.json().then((json) => ({ ok: res.ok, json })))
      .then(({ ok, json }) => {
        if (!cancelled && ok) setData(json as PaginatedResult<InquiryRecord>);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [page, statusFilter, sectorFilter, query, refreshTick]);

  const openDetail = (inq: InquiryRecord) => {
    setActive(inq);
    setEditStatus(inq.status);
    setEditNotes(inq.adminNotes || "");
  };

  const handleSaveStatus = async () => {
    if (!active) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/inquiries/${active.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: editStatus, adminNotes: editNotes }),
      });
      if (!res.ok) {
        onToast("Failed to update inquiry.", "error");
        return;
      }
      onToast(`Inquiry ${active.referenceCode} updated.`, "success");
      setActive(null);
      reloadInquiries();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (inq: InquiryRecord) => {
    if (!window.confirm(`Delete inquiry ${inq.referenceCode}?`)) return;
    const res = await fetch(`/api/inquiries/${inq.id}`, { method: "DELETE" });
    if (!res.ok) {
      onToast("Failed to delete inquiry.", "error");
      return;
    }
    onToast("Inquiry deleted.", "success");
    if (active?.id === inq.id) setActive(null);
    reloadInquiries();
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#E0E0E0] p-5">
        <h2 className="font-display text-xl font-semibold text-[#0A0A0A]">
          Client Consultation Inquiries
        </h2>
        <p className="text-xs text-[#666666]">
          Protected engineering desk inbox. Review site briefs from /contact,
          update workflow status and record internal proposal notes.
        </p>
      </div>

      {active ? (
        <div className="bg-white border border-[#0A0A0A] p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-[#E0E0E0] pb-3">
            <div>
              <span className="font-mono text-xs font-semibold text-[#CC0000]">
                {active.referenceCode}
              </span>
              <h3 className="font-sans text-lg font-semibold text-[#0A0A0A]">
                {active.fullName} — {active.siteLocation}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setActive(null)}
              className="p-1 text-[#666666] hover:text-[#0A0A0A]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#F3F3F3] border border-[#E0E0E0] p-4 text-xs">
            <div>
              <dt className="text-[#666666]">Email &amp; Phone</dt>
              <dd className="mt-1 font-semibold text-[#0A0A0A]">
                {active.email} · {active.phone}
              </dd>
            </div>
            <div>
              <dt className="text-[#666666]">Organization</dt>
              <dd className="mt-1 font-semibold text-[#0A0A0A]">
                {active.organization || "Private Client"}
              </dd>
            </div>
            <div>
              <dt className="text-[#666666]">Service &amp; Sector</dt>
              <dd className="mt-1 font-semibold text-[#0A0A0A]">
                {active.serviceSlug} ({active.sector})
              </dd>
            </div>
            <div>
              <dt className="text-[#666666]">Project Scale</dt>
              <dd className="mt-1 font-semibold text-[#0A0A0A]">
                {active.projectScale}
              </dd>
            </div>
            <div>
              <dt className="text-[#666666]">Preferred Start</dt>
              <dd className="mt-1 font-semibold text-[#0A0A0A]">
                {active.timeline}
              </dd>
            </div>
            <div>
              <dt className="text-[#666666]">Submitted</dt>
              <dd className="mt-1 font-mono text-[#0A0A0A]">
                {new Date(active.createdAt).toLocaleString()}
              </dd>
            </div>
          </dl>

          {active.scopeNotes ? (
            <div>
              <p className="text-xs font-semibold text-[#0A0A0A] mb-1">
                Client Scope Notes
              </p>
              <p className="border border-[#E0E0E0] bg-[#FAFAFA] p-3 text-sm text-[#383838] whitespace-pre-wrap">
                {active.scopeNotes}
              </p>
            </div>
          ) : null}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#E0E0E0] pt-4">
            <div>
              <label className="block text-xs font-semibold mb-1">
                Workflow Status
              </label>
              <select
                value={editStatus}
                onChange={(e) =>
                  setEditStatus(e.target.value as InquiryRecord["status"])
                }
                className="w-full border border-[#C8C8C8] bg-white px-3 py-2 text-sm"
              >
                <option value="new">New</option>
                <option value="reviewed">Reviewed</option>
                <option value="quoted">Quoted</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">
                Internal Engineering Notes
              </label>
              <textarea
                rows={2}
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
                placeholder="Site visit date, assigned engineer, quoted fee..."
                className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setActive(null)}
              className="border border-[#C8C8C8] px-4 py-2 text-xs font-semibold"
            >
              Close
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={handleSaveStatus}
              className="bg-[#E10600] hover:bg-[#B80400] px-5 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-white disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Inquiry Update"}
            </button>
          </div>
        </div>
      ) : null}

      <div className="bg-white border border-[#E0E0E0] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by status"
              className="border border-[#C8C8C8] bg-white px-3 py-1.5 text-xs"
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s === "all" ? "All Statuses" : s.toUpperCase()}
                </option>
              ))}
            </select>

            <select
              value={sectorFilter}
              onChange={(e) => {
                setSectorFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by sector"
              className="border border-[#C8C8C8] bg-white px-3 py-1.5 text-xs"
            >
              {SECTORS.map((s) => (
                <option key={s} value={s}>
                  {s === "All" ? "All Sectors" : s}
                </option>
              ))}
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
              placeholder="Search ref code, name, location..."
              className="w-full border border-[#C8C8C8] pl-8 pr-3 py-1.5 text-xs"
            />
          </div>
        </div>

        {loading ? (
          <p className="text-xs text-[#666666] py-6">Loading inquiries...</p>
        ) : data.items.length === 0 ? (
          <p className="text-xs text-[#666666] py-6">
            No inquiries match the active filters.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-y border-[#E0E0E0] text-[#666666] uppercase tracking-[0.06em]">
                  <th className="py-2.5 pr-4">Ref Code</th>
                  <th className="py-2.5 pr-4">Client</th>
                  <th className="py-2.5 pr-4">Site &amp; Sector</th>
                  <th className="py-2.5 pr-4">Status</th>
                  <th className="py-2.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E0E0]">
                {data.items.map((inq) => (
                  <tr key={inq.id}>
                    <td className="py-3 pr-4 font-mono font-semibold text-[#0A0A0A]">
                      {inq.referenceCode}
                    </td>
                    <td className="py-3 pr-4">
                      <p className="font-semibold text-[#0A0A0A]">
                        {inq.fullName}
                      </p>
                      <p className="text-[11px] text-[#666666]">
                        {inq.email} · {inq.phone}
                      </p>
                    </td>
                    <td className="py-3 pr-4">
                      <p className="text-[#0A0A0A]">{inq.siteLocation}</p>
                      <p className="text-[11px] text-[#666666]">
                        {inq.sector} · {inq.serviceSlug}
                      </p>
                    </td>
                    <td className="py-3 pr-4">
                      <span
                        className={`inline-block px-2 py-0.5 font-mono text-[10px] uppercase ${
                          inq.status === "new"
                            ? "bg-[#E10600]/10 text-[#CC0000] font-semibold"
                            : "bg-[#F3F3F3] text-[#383838]"
                        }`}
                      >
                        {inq.status}
                      </span>
                    </td>
                    <td className="py-3 text-right whitespace-nowrap space-x-2">
                      <button
                        type="button"
                        onClick={() => openDetail(inq)}
                        className="inline-flex items-center gap-1 border border-[#C8C8C8] px-2.5 py-1 hover:border-[#0A0A0A]"
                      >
                        <Eye className="h-3 w-3" />
                        Review
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(inq)}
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
          itemLabel="inquiries"
          onPageChange={setPage}
        />
      </div>
    </div>
  );
}
