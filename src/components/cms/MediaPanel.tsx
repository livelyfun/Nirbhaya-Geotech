"use client";

import { Check, Copy, Loader2, Search, Trash2, Upload } from "lucide-react";
import { useEffect, useState, type ChangeEvent } from "react";
import { PaginationBar } from "./PaginationBar";
import type { MediaAssetRecord } from "./types";

interface MediaPanelProps {
  onToast: (message: string, type?: "success" | "error") => void;
}

export function MediaPanel({ onToast }: MediaPanelProps) {
  const [items, setItems] = useState<MediaAssetRecord[]>([]);
  const [folders, setFolders] = useState<string[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [folderFilter, setFolderFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshTick, setRefreshTick] = useState(0);

  const [uploading, setUploading] = useState(false);
  const [altText, setAltText] = useState("");
  const [targetFolder, setTargetFolder] = useState("nirbhaya/uploads");
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const reloadMedia = () => setRefreshTick((t) => t + 1);

  useEffect(() => {
    let cancelled = false;
    const params = new URLSearchParams({ page: String(page), limit: "12" });
    if (folderFilter !== "all") params.set("folder", folderFilter);
    if (query.trim()) params.set("q", query.trim());

    fetch(`/api/cms/media?${params.toString()}`)
      .then((res) => res.json().then((json) => ({ ok: res.ok, json })))
      .then(({ ok, json }) => {
        if (!cancelled && ok) {
          const d = json as {
            items?: MediaAssetRecord[];
            folders?: string[];
            total?: number;
            totalPages?: number;
          };
          setItems(d.items ?? []);
          setFolders(d.folders ?? []);
          setTotal(d.total ?? 0);
          setTotalPages(d.totalPages ?? 1);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [page, folderFilter, query, refreshTick]);

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("altText", altText.trim() || file.name);
      fd.append("folder", targetFolder);

      const res = await fetch("/api/cms/upload", { method: "POST", body: fd });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        onToast(data.error || "Cloudinary upload failed.", "error");
        return;
      }
      setAltText("");
      onToast("Image uploaded to Cloudinary and indexed.", "success");
      reloadMedia();
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleCopy = async (item: MediaAssetRecord) => {
    await navigator.clipboard.writeText(item.url);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const handleDelete = async (item: MediaAssetRecord) => {
    if (!window.confirm(`Remove "${item.publicId}" from Media Library index?`)) {
      return;
    }
    const res = await fetch(`/api/cms/media?id=${item.id}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      onToast("Failed to remove media record.", "error");
      return;
    }
    onToast("Media asset removed from library.", "success");
    reloadMedia();
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#E0E0E0] p-5 space-y-4">
        <div>
          <h2 className="font-display text-xl font-semibold text-[#0A0A0A]">
            Cloudinary Media Library
          </h2>
          <p className="text-xs text-[#666666]">
            Upload high-resolution architectural renders, site photos and team
            portraits directly to Cloudinary (`m2ns7bvs`).
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-[#E0E0E0] pt-4 items-end">
          <div>
            <label className="block text-[11px] font-semibold mb-1">
              Target Folder
            </label>
            <select
              value={targetFolder}
              onChange={(e) => setTargetFolder(e.target.value)}
              className="w-full border border-[#C8C8C8] bg-white px-3 py-2 text-xs"
            >
              <option value="nirbhaya/uploads">nirbhaya/uploads</option>
              <option value="nirbhaya/projects">nirbhaya/projects</option>
              <option value="nirbhaya/journal">nirbhaya/journal</option>
              <option value="nirbhaya/team">nirbhaya/team</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold mb-1">
              Alt Text (optional)
            </label>
            <input
              type="text"
              value={altText}
              onChange={(e) => setAltText(e.target.value)}
              placeholder="Site borehole investigation..."
              className="w-full border border-[#C8C8C8] px-3 py-2 text-xs"
            />
          </div>

          <label className="inline-flex cursor-pointer items-center justify-center gap-2 bg-[#E10600] hover:bg-[#B80400] px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-white">
            {uploading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Upload className="h-4 w-4" />
            )}
            <span>{uploading ? "Uploading..." : "Upload Image"}</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleUpload}
              disabled={uploading}
              className="sr-only"
            />
          </label>
        </div>
      </div>

      <div className="bg-white border border-[#E0E0E0] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <select
            value={folderFilter}
            onChange={(e) => {
              setFolderFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by folder"
            className="border border-[#C8C8C8] bg-white px-3 py-1.5 text-xs"
          >
            <option value="all">All Folders</option>
            {folders.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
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
              placeholder="Search public ID or alt..."
              className="w-full border border-[#C8C8C8] pl-8 pr-3 py-1.5 text-xs"
            />
          </div>
        </div>

        {loading ? (
          <p className="text-xs text-[#666666] py-6">Loading media library...</p>
        ) : items.length === 0 ? (
          <p className="text-xs text-[#666666] py-6">No media assets found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="border border-[#E0E0E0] bg-[#FAFAFA] flex flex-col"
              >
                <div className="aspect-[16/10] bg-[#E8E8E8] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.url}
                    alt={item.alt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-3 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="truncate font-mono text-[11px] font-semibold text-[#0A0A0A]">
                      {item.publicId}
                    </p>
                    <p className="text-[11px] text-[#666666]">
                      {item.width}×{item.height} · {item.format.toUpperCase()} ·{" "}
                      {item.folder}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-[#E0E0E0]">
                    <button
                      type="button"
                      onClick={() => handleCopy(item)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0A0A0A] hover:text-[#CC0000]"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-700" />
                          Copied URL
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy URL
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      className="inline-flex items-center gap-1 text-[11px] text-[#CC0000] hover:underline"
                    >
                      <Trash2 className="h-3 w-3" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <PaginationBar
          page={page}
          totalPages={totalPages}
          total={total}
          limit={12}
          itemLabel="assets"
          onPageChange={setPage}
        />
      </div>
    </div>
  );
}
