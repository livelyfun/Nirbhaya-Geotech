"use client";

import { Plus, Trash2 } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import type { SiteSettings } from "@/types/cms";

interface SettingsPanelProps {
  onToast: (message: string, type?: "success" | "error") => void;
}

export function SettingsPanel({ onToast }: SettingsPanelProps) {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/cms/settings")
      .then((r) => r.json())
      .then((d: { settings?: SiteSettings }) => {
        if (d.settings) setSettings(d.settings);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    try {
      const res = await fetch("/api/cms/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        onToast(json.error || "Failed to save site settings.", "error");
        return;
      }
      onToast("Site settings & standards saved and revalidated.", "success");
    } finally {
      setSaving(false);
    }
  };

  if (loading || !settings) {
    return (
      <div className="bg-white border border-[#E0E0E0] p-8 text-xs text-[#666666]">
        Loading site settings...
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="bg-white border border-[#E0E0E0] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-semibold text-[#0A0A0A]">
            Site Settings &amp; Design Standards
          </h2>
          <p className="text-xs text-[#666666]">
            Edit practice profile, Birtamode office contact details, hero key
            figures and governing codes.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="bg-[#E10600] hover:bg-[#B80400] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-white disabled:opacity-60 shrink-0"
        >
          {saving ? "Saving..." : "Save Settings"}
        </button>
      </div>

      <div className="bg-white border border-[#E0E0E0] p-6 space-y-4">
        <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.08em] text-[#0A0A0A]">
          Company Identity &amp; Description
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">
              Registered Company Name *
            </label>
            <input
              type="text"
              required
              value={settings.companyName}
              onChange={(e) =>
                setSettings({ ...settings, companyName: e.target.value })
              }
              className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">
              Short Name *
            </label>
            <input
              type="text"
              required
              value={settings.shortName}
              onChange={(e) =>
                setSettings({ ...settings, shortName: e.target.value })
              }
              className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold mb-1">
              Tagline *
            </label>
            <input
              type="text"
              required
              value={settings.tagline}
              onChange={(e) =>
                setSettings({ ...settings, tagline: e.target.value })
              }
              className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold mb-1">
              Practice Description *
            </label>
            <textarea
              rows={3}
              required
              value={settings.description}
              onChange={(e) =>
                setSettings({ ...settings, description: e.target.value })
              }
              className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold mb-1">
              Registration Note *
            </label>
            <input
              type="text"
              required
              value={settings.registrationNote}
              onChange={(e) =>
                setSettings({ ...settings, registrationNote: e.target.value })
              }
              className="w-full border border-[#C8C8C8] px-3 py-2 text-xs font-mono"
            />
          </div>
        </div>
      </div>

      <div className="bg-white border border-[#E0E0E0] p-6 space-y-4">
        <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.08em] text-[#0A0A0A]">
          Address &amp; Engineering Desk Contact
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">
              Address Line 1 *
            </label>
            <input
              type="text"
              required
              value={settings.address.line1}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  address: { ...settings.address, line1: e.target.value },
                })
              }
              className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">
              City / District *
            </label>
            <input
              type="text"
              required
              value={settings.address.city}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  address: { ...settings.address, city: e.target.value },
                })
              }
              className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">
              Country *
            </label>
            <input
              type="text"
              required
              value={settings.address.country}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  address: { ...settings.address, country: e.target.value },
                })
              }
              className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">
              Primary Phone / WhatsApp
            </label>
            <input
              type="text"
              value={settings.contact.phonePrimary ?? ""}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contact: {
                    ...settings.contact,
                    phonePrimary: e.target.value,
                  },
                })
              }
              placeholder="+977-98XXXXXXXX"
              className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">
              Secondary Phone
            </label>
            <input
              type="text"
              value={settings.contact.phoneSecondary ?? ""}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contact: {
                    ...settings.contact,
                    phoneSecondary: e.target.value,
                  },
                })
              }
              className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">
              Proposal Email *
            </label>
            <input
              type="email"
              required
              value={settings.contact.email}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contact: { ...settings.contact, email: e.target.value },
                })
              }
              className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
            />
          </div>
          <div className="sm:col-span-3">
            <label className="block text-xs font-semibold mb-1">
              Office Hours *
            </label>
            <input
              type="text"
              required
              value={settings.contact.officeHours}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contact: { ...settings.contact, officeHours: e.target.value },
                })
              }
              className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
            />
          </div>
        </div>
      </div>

      {/* Hero Key Figures */}
      <div className="bg-white border border-[#E0E0E0] p-6 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.08em] text-[#0A0A0A]">
            Hero Key Figures Strip
          </h3>
          <button
            type="button"
            onClick={() =>
              setSettings({
                ...settings,
                heroStats: [
                  ...settings.heroStats,
                  { value: "100%", label: "New Metric" },
                ],
              })
            }
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#CC0000] hover:underline"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Stat
          </button>
        </div>

        <div className="space-y-2">
          {settings.heroStats.map((st, idx) => (
            <div key={idx} className="grid grid-cols-12 gap-2 items-center">
              <input
                type="text"
                value={st.value}
                onChange={(e) => {
                  const next = [...settings.heroStats];
                  next[idx] = { ...next[idx], value: e.target.value };
                  setSettings({ ...settings, heroStats: next });
                }}
                placeholder="Value"
                className="col-span-3 border border-[#C8C8C8] px-3 py-1.5 font-display text-sm"
              />
              <input
                type="text"
                value={st.label}
                onChange={(e) => {
                  const next = [...settings.heroStats];
                  next[idx] = { ...next[idx], label: e.target.value };
                  setSettings({ ...settings, heroStats: next });
                }}
                placeholder="Label"
                className="col-span-8 border border-[#C8C8C8] px-3 py-1.5 text-sm"
              />
              <button
                type="button"
                onClick={() =>
                  setSettings({
                    ...settings,
                    heroStats: settings.heroStats.filter((_, i) => i !== idx),
                  })
                }
                disabled={settings.heroStats.length <= 1}
                className="col-span-1 p-1.5 text-[#CC0000] disabled:opacity-30"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Design Standards Ledger */}
      <div className="bg-white border border-[#E0E0E0] p-6 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.08em] text-[#0A0A0A]">
            Applicable Design Codes &amp; Standards
          </h3>
          <button
            type="button"
            onClick={() =>
              setSettings({
                ...settings,
                standards: [
                  ...settings.standards,
                  { code: "", authority: "", scope: "" },
                ],
              })
            }
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#CC0000] hover:underline"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Standard
          </button>
        </div>

        <div className="space-y-2">
          {settings.standards.map((std, idx) => (
            <div key={idx} className="grid grid-cols-12 gap-2 items-center">
              <input
                type="text"
                value={std.code}
                onChange={(e) => {
                  const next = [...settings.standards];
                  next[idx] = { ...next[idx], code: e.target.value };
                  setSettings({ ...settings, standards: next });
                }}
                placeholder="NBC 105:2020"
                className="col-span-3 border border-[#C8C8C8] px-3 py-1.5 font-mono text-xs"
              />
              <input
                type="text"
                value={std.authority}
                onChange={(e) => {
                  const next = [...settings.standards];
                  next[idx] = { ...next[idx], authority: e.target.value };
                  setSettings({ ...settings, standards: next });
                }}
                placeholder="Authority"
                className="col-span-4 border border-[#C8C8C8] px-3 py-1.5 text-xs"
              />
              <input
                type="text"
                value={std.scope}
                onChange={(e) => {
                  const next = [...settings.standards];
                  next[idx] = { ...next[idx], scope: e.target.value };
                  setSettings({ ...settings, standards: next });
                }}
                placeholder="Scope"
                className="col-span-4 border border-[#C8C8C8] px-3 py-1.5 text-xs"
              />
              <button
                type="button"
                onClick={() =>
                  setSettings({
                    ...settings,
                    standards: settings.standards.filter((_, i) => i !== idx),
                  })
                }
                disabled={settings.standards.length <= 1}
                className="col-span-1 p-1.5 text-[#CC0000] disabled:opacity-30"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}
