"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Fingerprint,
  Loader2,
  Lock,
  ShieldCheck,
  User,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CmsThemeToggle } from "./CmsThemeToggle";

interface CmsLoginViewProps {
  adminBase: string;
}

const ARC_RADIUS = 52;
const ARC_CIRCUMFERENCE = 2 * Math.PI * ARC_RADIUS;

export function CmsLoginView({ adminBase }: CmsLoginViewProps) {
  const router = useRouter();
  const [tab, setTab] = useState<"signin" | "info">("signin");
  const [step, setStep] = useState<1 | 2>(1);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const usernameRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (tab !== "signin") return;
    if (step === 1) {
      usernameRef.current?.focus();
    } else {
      passwordRef.current?.focus();
    }
  }, [step, tab]);

  const progress = loading
    ? 1
    : step === 1
      ? username.trim()
        ? 0.48
        : 0.22
      : password
        ? 0.88
        : 0.62;

  const dashOffset = ARC_CIRCUMFERENCE * (1 - progress);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (step === 1) {
      if (!username.trim()) {
        setError("Please enter your admin username to continue.");
        usernameRef.current?.focus();
        return;
      }
      setStep(2);
      return;
    }

    if (!username.trim()) {
      setStep(1);
      setError("Please enter your admin username.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      passwordRef.current?.focus();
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

  const activeDot = loading ? 3 : step;

  return (
    <div className="min-h-screen flex flex-col px-4 py-6 sm:px-8 sm:py-8">
      {/* Minimal floating top bar */}
      <header className="mx-auto w-full max-w-5xl flex items-center justify-between gap-4">
        <Link
          href="/"
          className="neu-btn inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-[var(--neu-body)] hover:text-[var(--neu-ink)]"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[var(--neu-accent)]" />
          <span>Public Site</span>
        </Link>

        <CmsThemeToggle />
      </header>

      {/* Centered floating Soft UI card */}
      <main className="flex-1 flex items-center justify-center py-8 sm:py-12">
        <div className="w-full max-w-[400px] rounded-[32px] neu-surface px-7 py-8 sm:px-9 sm:py-10 space-y-7">
          {/* Top recessed segmented control pill */}
          <div
            role="tablist"
            aria-label="CMS access view"
            className="rounded-full neu-inset p-1.5 grid grid-cols-2 gap-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "signin"}
              onClick={() => {
                setTab("signin");
                setError(null);
              }}
              className={`rounded-full py-2.5 text-xs font-semibold transition-all ${
                tab === "signin"
                  ? "neu-surface-sm text-[var(--neu-ink)]"
                  : "text-[var(--neu-muted)] hover:text-[var(--neu-ink)]"
              }`}
            >
              Sign in
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "info"}
              onClick={() => {
                setTab("info");
                setError(null);
              }}
              className={`rounded-full py-2.5 text-xs font-semibold transition-all ${
                tab === "info"
                  ? "neu-surface-sm text-[var(--neu-ink)]"
                  : "text-[var(--neu-muted)] hover:text-[var(--neu-ink)]"
              }`}
            >
              Access info
            </button>
          </div>

          {tab === "info" ? (
            <div className="space-y-6 py-2 text-center">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full neu-dial-outer">
                <div className="flex h-16 w-16 items-center justify-center rounded-full neu-dial-inner">
                  <ShieldCheck className="h-7 w-7 text-[var(--neu-accent)]" />
                </div>
              </div>

              <div className="space-y-1.5">
                <h1 className="text-[24px] font-semibold tracking-[-0.02em] text-[var(--neu-ink)]">
                  Private Practice CMS
                </h1>
                <p className="text-xs leading-relaxed text-[var(--neu-muted)]">
                  Authorized workspace for Nirbhaya Geotech Engineering Company
                  Pvt. Ltd. Public signup is disabled.
                </p>
              </div>

              <div className="rounded-2xl neu-inset-sm px-4 py-3.5 text-left space-y-2 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[var(--neu-muted)]">Active route</span>
                  <span className="font-mono font-semibold text-[var(--neu-ink)]">
                    {adminBase}
                  </span>
                </div>
                <div className="border-t border-[var(--neu-rule)] pt-2 text-[11px] leading-relaxed text-[var(--neu-body)]">
                  Manage projects, engineering services, Groundwork articles,
                  team leadership, client inquiries, media assets and access
                  security.
                </div>
              </div>

              <button
                type="button"
                onClick={() => setTab("signin")}
                className="neu-btn-accent mx-auto inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-semibold tracking-[0.04em]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Sign in
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              {/* Concentric dial emblem with coral progress arc */}
              <div className="flex justify-center pt-1">
                <div className="relative h-32 w-32 rounded-full neu-dial-outer flex items-center justify-center">
                  <svg
                    viewBox="0 0 120 120"
                    className={`absolute inset-0 h-full w-full -rotate-90 pointer-events-none ${
                      loading ? "neu-arc-spin" : ""
                    }`}
                    aria-hidden="true"
                  >
                    <circle
                      cx="60"
                      cy="60"
                      r={ARC_RADIUS}
                      fill="none"
                      stroke="var(--neu-accent)"
                      strokeWidth={3.5}
                      strokeLinecap="round"
                      strokeDasharray={ARC_CIRCUMFERENCE}
                      strokeDashoffset={dashOffset}
                      style={{
                        transition: "stroke-dashoffset 0.35s ease",
                      }}
                    />
                  </svg>

                  <div className="h-[84px] w-[84px] rounded-full neu-dial-inner flex items-center justify-center">
                    <Fingerprint
                      className="h-9 w-9 text-[var(--neu-ink)]"
                      strokeWidth={1.6}
                    />
                  </div>
                </div>
              </div>

              {/* Greeting */}
              <div className="text-center space-y-1">
                <h1 className="text-[26px] font-semibold tracking-[-0.02em] leading-tight text-[var(--neu-ink)]">
                  Welcome back
                </h1>
                <p className="text-xs text-[var(--neu-muted)]">
                  Sign in to your space
                </p>
                <p className="pt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--neu-muted)]/85">
                  Nirbhaya Geotech · CMS
                </p>
              </div>

              {error ? (
                <div
                  role="alert"
                  className="rounded-2xl px-4 py-2.5 text-center text-xs font-medium"
                  style={{
                    backgroundColor: "var(--neu-danger-bg)",
                    color: "var(--neu-danger-text)",
                    border: "1px solid rgba(224, 90, 71, 0.35)",
                  }}
                >
                  {error}
                </div>
              ) : null}

              {/* Two-step recessed pill input */}
              <div className="space-y-3">
                {step === 2 ? (
                  <div className="flex justify-center">
                    <button
                      type="button"
                      onClick={() => {
                        setStep(1);
                        setError(null);
                      }}
                      className="neu-btn inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-medium text-[var(--neu-body)] hover:text-[var(--neu-ink)]"
                    >
                      <ArrowLeft className="h-3 w-3 text-[var(--neu-accent)]" />
                      <span className="font-mono">{username.trim()}</span>
                    </button>
                  </div>
                ) : null}

                {step === 1 ? (
                  <label className="neu-inset-pill flex items-center gap-3 rounded-2xl px-4 py-3 cursor-text">
                    <User className="h-4 w-4 shrink-0 text-[var(--neu-muted)]" />
                    <div className="min-w-0 flex-1">
                      <span className="block text-[10px] font-medium text-[var(--neu-muted)]">
                        Username
                      </span>
                      <input
                        ref={usernameRef}
                        id="cms-username"
                        name="username"
                        type="text"
                        autoComplete="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="nirbhaya-admin"
                        className="w-full bg-transparent text-sm font-medium text-[var(--neu-ink)] placeholder:text-[var(--neu-muted)]/60 caret-[var(--neu-accent)] focus:outline-none"
                      />
                    </div>
                  </label>
                ) : (
                  <label className="neu-inset-pill flex items-center gap-3 rounded-2xl px-4 py-3 cursor-text">
                    <Lock className="h-4 w-4 shrink-0 text-[var(--neu-muted)]" />
                    <div className="min-w-0 flex-1">
                      <span className="block text-[10px] font-medium text-[var(--neu-muted)]">
                        Password
                      </span>
                      <input
                        ref={passwordRef}
                        id="cms-password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter admin password"
                        className="w-full bg-transparent text-sm font-medium text-[var(--neu-ink)] placeholder:text-[var(--neu-muted)]/60 caret-[var(--neu-accent)] focus:outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="p-1 text-[var(--neu-muted)] hover:text-[var(--neu-ink)] transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </label>
                )}
              </div>

              {/* Three step indicator pills */}
              <div
                className="flex items-center justify-center gap-2"
                aria-label="Sign in steps"
              >
                <button
                  type="button"
                  onClick={() => {
                    if (!loading) {
                      setStep(1);
                      setError(null);
                    }
                  }}
                  aria-label="Go to username step"
                  aria-current={activeDot === 1 ? "step" : undefined}
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    activeDot === 1
                      ? "w-6 bg-[var(--neu-accent)]"
                      : "w-1.5 bg-[var(--neu-muted)]/35 hover:bg-[var(--neu-muted)]/60"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!loading && username.trim()) {
                      setStep(2);
                      setError(null);
                    }
                  }}
                  aria-label="Go to password step"
                  aria-current={activeDot === 2 ? "step" : undefined}
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    activeDot === 2
                      ? "w-6 bg-[var(--neu-accent)]"
                      : "w-1.5 bg-[var(--neu-muted)]/35 hover:bg-[var(--neu-muted)]/60"
                  }`}
                />
                <span
                  aria-hidden="true"
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    activeDot === 3
                      ? "w-6 bg-[var(--neu-accent)]"
                      : "w-1.5 bg-[var(--neu-muted)]/35"
                  }`}
                />
              </div>

              {/* Circular extruded action button */}
              <div className="flex justify-center pt-1">
                <button
                  type="submit"
                  disabled={loading}
                  aria-label={
                    step === 1 ? "Continue to password" : "Sign in to CMS"
                  }
                  className="neu-btn-circle flex h-14 w-14 items-center justify-center rounded-full disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--neu-accent)]"
                >
                  {loading ? (
                    <Loader2 className="h-5 w-5 animate-spin text-[var(--neu-accent)]" />
                  ) : (
                    <ArrowRight className="h-5 w-5" />
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}
