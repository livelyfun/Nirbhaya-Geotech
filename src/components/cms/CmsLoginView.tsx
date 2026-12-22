"use client";

import Link from "next/link";
import { ArrowRight, Eye, EyeOff, Lock, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

interface CmsLoginViewProps {
  adminBase: string;
}

export function CmsLoginView({ adminBase }: CmsLoginViewProps) {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    if (!username.trim() || !password) {
      setError("Please enter both your admin username and password.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/cms/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setError(data.error || "Invalid credentials.");
        return;
      }

      router.refresh();
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F3F3]">
      <div className="h-[2px] w-full bg-[#E10600]" aria-hidden="true" />
      <header className="bg-[#0A0A0A] text-white border-b border-[#262626]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-[#E10600]" />
            <div>
              <p className="font-display text-sm font-semibold tracking-[0.06em]">
                NIRBHAYA GEOTECH
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8E8E8E]">
                Private Practice CMS · {adminBase}
              </p>
            </div>
          </div>
          <Link
            href="/"
            className="text-xs font-semibold text-[#D1D1D1] hover:text-white transition-colors"
          >
            Return to Public Site
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-md bg-white border border-[#E0E0E0] border-t-2 border-t-[#0A0A0A] p-8 sm:p-10 space-y-6">
          <div className="space-y-2">
            <p className="border-l-2 border-[#E10600] pl-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#CC0000]">
              Authorized Access Only
            </p>
            <h1 className="font-display text-2xl font-semibold tracking-[0.02em] text-[#0A0A0A]">
              Studio CMS Sign In
            </h1>
            <p className="text-xs text-[#666666] leading-relaxed">
              Manage projects, engineering services, Groundwork journal articles,
              team leadership, client inquiries and access security.
            </p>
          </div>

          {error ? (
            <div
              role="alert"
              className="border border-[#E10600]/40 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-[#B80400]"
            >
              {error}
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="cms-username"
                className="block text-xs font-semibold text-[#0A0A0A] mb-1.5"
              >
                Admin Username
              </label>
              <input
                id="cms-username"
                name="username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="nirbhaya-admin"
                className="w-full border border-[#C8C8C8] bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#0A0A0A] focus:bg-white focus:border-[#0A0A0A] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="cms-password"
                className="block text-xs font-semibold text-[#0A0A0A] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="cms-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full border border-[#C8C8C8] bg-[#FAFAFA] pl-3.5 pr-10 py-2.5 text-sm text-[#0A0A0A] focus:bg-white focus:border-[#0A0A0A] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#666666] hover:text-[#0A0A0A]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#E10600] hover:bg-[#B80400] disabled:opacity-60 px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors"
            >
              <Lock className="h-3.5 w-3.5" />
              {loading ? "Signing In..." : "Sign In to CMS"}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
