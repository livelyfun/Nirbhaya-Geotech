"use client";

import { AlertTriangle, KeyRound, ShieldCheck } from "lucide-react";
import { useState, type FormEvent } from "react";

interface SecurityPanelProps {
  currentAdminPath: string;
  currentUsername: string;
  onToast: (message: string, type?: "success" | "error") => void;
  onConfigUpdated: (nextPath: string, nextUsername: string) => void;
}

export function SecurityPanel({
  currentAdminPath,
  currentUsername,
  onToast,
  onConfigUpdated,
}: SecurityPanelProps) {
  const [adminPath, setAdminPath] = useState(currentAdminPath);
  const [username, setUsername] = useState(currentUsername);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!currentPassword) {
      setError("Enter your current password to authorize security changes.");
      return;
    }

    if (newPassword && newPassword !== confirmPassword) {
      setError("New password and confirmation do not match.");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/cms/auth/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword,
          adminPath: adminPath.trim(),
          username: username.trim(),
          newPassword: newPassword || undefined,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        adminPath?: string;
        username?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setError(data.error || "Failed to update security configuration.");
        onToast(data.error || "Security update failed.", "error");
        return;
      }

      const nextPath = data.adminPath || adminPath.trim();
      const nextUsername = data.username || username.trim();
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      onConfigUpdated(nextPath, nextUsername);
      onToast(
        `Access updated. Active CMS route is now ${nextPath}.`,
        "success"
      );

      if (nextPath !== currentAdminPath) {
        window.location.assign(nextPath);
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#E0E0E0] border-t-2 border-t-[#0A0A0A] p-6 space-y-2">
        <div className="flex items-center gap-2 text-[#CC0000]">
          <ShieldCheck className="h-4 w-4" />
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em]">
            Hidden Route &amp; Credential Management
          </span>
        </div>
        <h2 className="font-display text-2xl font-semibold text-[#0A0A0A]">
          Admin Access &amp; Security
        </h2>
        <p className="text-xs text-[#666666] leading-relaxed max-w-2xl">
          Update the hidden CMS URL path, admin username, or password at
          runtime. Once changed, the previous admin URL immediately returns HTTP
          404 and all prior sessions are invalidated.
        </p>
      </div>

      <div className="bg-amber-50 border border-amber-300 p-4 flex items-start gap-3 text-xs text-amber-900">
        <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-amber-700" />
        <div className="space-y-1">
          <p className="font-semibold">
            Important: Bookmark your new hidden path before saving.
          </p>
          <p>
            Public routes (<code className="font-mono">/</code>,{" "}
            <code className="font-mono">/services</code>,{" "}
            <code className="font-mono">/projects</code>,{" "}
            <code className="font-mono">/journal</code>,{" "}
            <code className="font-mono">/about</code>,{" "}
            <code className="font-mono">/contact</code>,{" "}
            <code className="font-mono">/api</code>) are reserved and cannot be
            used. Paths must start with <code className="font-mono">/</code> and
            use lowercase letters, numbers, or hyphens.
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-[#E0E0E0] p-6 space-y-5 max-w-2xl"
      >
        {error ? (
          <div
            role="alert"
            className="border border-[#E10600]/40 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-[#B80400]"
          >
            {error}
          </div>
        ) : null}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="sec-admin-path"
              className="block text-xs font-semibold text-[#0A0A0A] mb-1"
            >
              Hidden CMS Path *
            </label>
            <input
              id="sec-admin-path"
              type="text"
              required
              value={adminPath}
              onChange={(e) => setAdminPath(e.target.value)}
              placeholder="/nirbhaya-desk"
              className="w-full border border-[#C8C8C8] px-3 py-2 font-mono text-sm"
            />
            <p className="mt-1 text-[11px] text-[#666666]">
              Currently: <span className="font-mono">{currentAdminPath}</span>
            </p>
          </div>

          <div>
            <label
              htmlFor="sec-username"
              className="block text-xs font-semibold text-[#0A0A0A] mb-1"
            >
              Admin Username *
            </label>
            <input
              id="sec-username"
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="border-t border-[#E0E0E0] pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="sec-new-pass"
              className="block text-xs font-semibold text-[#0A0A0A] mb-1"
            >
              New Password (leave blank to keep current)
            </label>
            <input
              id="sec-new-pass"
              type="password"
              autoComplete="new-password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Minimum 8 characters"
              className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="sec-confirm-pass"
              className="block text-xs font-semibold text-[#0A0A0A] mb-1"
            >
              Confirm New Password
            </label>
            <input
              id="sec-confirm-pass"
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter new password"
              className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="border-t border-[#E0E0E0] pt-4">
          <label
            htmlFor="sec-current-pass"
            className="block text-xs font-semibold text-[#0A0A0A] mb-1"
          >
            Current Password (required to confirm changes) *
          </label>
          <input
            id="sec-current-pass"
            type="password"
            required
            autoComplete="current-password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Enter current password"
            className="w-full border border-[#C8C8C8] px-3 py-2 text-sm"
          />
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 bg-[#E10600] hover:bg-[#B80400] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-white disabled:opacity-60"
          >
            <KeyRound className="h-3.5 w-3.5" />
            {saving ? "Updating Security..." : "Update Access & Security"}
          </button>
        </div>
      </form>
    </div>
  );
}
