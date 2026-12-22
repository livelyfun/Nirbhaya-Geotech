"use client";

import { FolderOpen, Loader2, Upload, X } from "lucide-react";
import { useState, type ChangeEvent } from "react";
import { getMediaUrl } from "@/lib/cloudinary";
import type { MediaAsset } from "@/types/cms";
import type { MediaAssetRecord } from "./types";

interface ImagePickerFieldProps {
  label: string;
  value: MediaAsset;
  onChange: (next: MediaAsset) => void;
  folder?: string;
}

export function ImagePickerField({
  label,
  value,
  onChange,
  folder = "nirbhaya/uploads",
}: ImagePickerFieldProps) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [libraryItems, setLibraryItems] = useState<MediaAssetRecord[]>([]);
  const [loadingLib, setLoadingLib] = useState(false);

  const previewUrl = value.url
    ? getMediaUrl(value, { width: 480, crop: "limit" })
    : "";

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("altText", value.alt || file.name);
      fd.append("folder", folder);

      const res = await fetch("/api/cms/upload", {
        method: "POST",
        body: fd,
      });
      const data = (await res.json()) as {
        asset?: MediaAssetRecord;
        error?: string;
      };
      if (!res.ok || !data.asset) {
        setUploadError(data.error || "Upload failed.");
        return;
      }
      onChange({
        url: data.asset.url,
        publicId: data.asset.publicId,
        alt: value.alt || data.asset.alt,
        width: data.asset.width,
        height: data.asset.height,
      });
    } catch {
      setUploadError("Network error while uploading image.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const openLibrary = async () => {
    setLibraryOpen(true);
    setLoadingLib(true);
    try {
      const res = await fetch("/api/cms/media?limit=24");
      const data = (await res.json()) as { items?: MediaAssetRecord[] };
      setLibraryItems(data.items ?? []);
    } finally {
      setLoadingLib(false);
    }
  };

  return (
    <div className="rounded-2xl neu-inset-sm p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--neu-ink)]">
          {label}
        </span>

        <div className="flex flex-wrap items-center gap-2">
          <label className="neu-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold">
            {uploading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin text-[var(--neu-accent)]" />
            ) : (
              <Upload className="h-3.5 w-3.5 text-[var(--neu-accent)]" />
            )}
            <span>{uploading ? "Uploading..." : "Upload to Cloudinary"}</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleUpload}
              className="sr-only"
              disabled={uploading}
            />
          </label>

          <button
            type="button"
            onClick={openLibrary}
            className="neu-btn inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold"
          >
            <FolderOpen className="h-3.5 w-3.5" />
            Choose from Library
          </button>
        </div>
      </div>

      {uploadError ? (
        <p className="text-xs text-[var(--neu-danger-text)]">{uploadError}</p>
      ) : null}

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
        <div className="sm:col-span-4 aspect-[16/10] rounded-xl neu-inset overflow-hidden flex items-center justify-center">
          {previewUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={previewUrl}
              alt={value.alt || "Preview"}
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="text-[11px] text-[var(--neu-muted)]">
              No image selected
            </span>
          )}
        </div>

        <div className="sm:col-span-8 space-y-2.5">
          <div>
            <label className="block text-[11px] font-semibold text-[#383838] mb-1">
              Image URL / Local Path
            </label>
            <input
              type="text"
              value={value.url}
              onChange={(e) => onChange({ ...value, url: e.target.value })}
              placeholder="https://res.cloudinary.com/... or /images/..."
              className="w-full border border-[#C8C8C8] bg-white px-3 py-1.5 text-xs text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[11px] font-semibold text-[#383838] mb-1">
                Cloudinary Public ID (optional)
              </label>
              <input
                type="text"
                value={value.publicId ?? ""}
                onChange={(e) =>
                  onChange({
                    ...value,
                    publicId: e.target.value || undefined,
                  })
                }
                placeholder="nirbhaya/projects/..."
                className="w-full border border-[#C8C8C8] bg-white px-3 py-1.5 font-mono text-xs text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#383838] mb-1">
                Alt Text (Accessibility &amp; SEO)
              </label>
              <input
                type="text"
                value={value.alt}
                onChange={(e) => onChange({ ...value, alt: e.target.value })}
                placeholder="Describe the photograph or render"
                className="w-full border border-[#C8C8C8] bg-white px-3 py-1.5 text-xs text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {libraryOpen ? (
        <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
          <div className="rounded-[28px] neu-surface max-w-3xl w-full max-h-[80vh] flex flex-col overflow-hidden">
            <div className="flex items-center justify-between border-b border-[var(--neu-rule)] px-6 py-4">
              <h4 className="font-sans text-sm font-semibold text-[var(--neu-ink)]">
                Select Media Asset from Cloudinary Library
              </h4>
              <button
                type="button"
                onClick={() => setLibraryOpen(false)}
                className="neu-btn flex h-8 w-8 items-center justify-center rounded-full text-[var(--neu-muted)] hover:text-[var(--neu-ink)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto flex-1">
              {loadingLib ? (
                <p className="text-xs text-[var(--neu-muted)]">
                  Loading media assets...
                </p>
              ) : libraryItems.length === 0 ? (
                <p className="text-xs text-[var(--neu-muted)]">
                  No media assets uploaded yet.
                </p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {libraryItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onChange({
                          url: item.url,
                          publicId: item.publicId,
                          alt: value.alt || item.alt,
                          width: item.width || 1920,
                          height: item.height || 1080,
                        });
                        setLibraryOpen(false);
                      }}
                      className="group text-left rounded-2xl neu-surface-sm overflow-hidden transition-transform hover:-translate-y-0.5"
                    >
                      <div className="aspect-[16/10] bg-[var(--neu-inset-bg)] overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.url}
                          alt={item.alt}
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <div className="p-2.5">
                        <p className="truncate font-mono text-[10px] text-[var(--neu-ink)]">
                          {item.publicId}
                        </p>
                        <p className="truncate text-[10px] text-[var(--neu-muted)]">
                          {item.width}×{item.height}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
