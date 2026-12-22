"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import {
  BookOpen,
  Building2,
  Compass,
  ExternalLink,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Shield,
  Users,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { CmsThemeToggle } from "./CmsThemeToggle";
import { OverviewPanel } from "./OverviewPanel";
import type { CmsTabId } from "./types";

function PanelLoading() {
  return (
    <div className="rounded-[24px] neu-surface p-8 text-xs font-mono text-[var(--neu-muted)]">
      Loading module...
    </div>
  );
}

const ProjectsPanel = dynamic(
  () => import("./ProjectsPanel").then((m) => m.ProjectsPanel),
  { loading: () => <PanelLoading /> }
);
const ServicesPanel = dynamic(
  () => import("./ServicesPanel").then((m) => m.ServicesPanel),
  { loading: () => <PanelLoading /> }
);
const ArticlesPanel = dynamic(
  () => import("./ArticlesPanel").then((m) => m.ArticlesPanel),
  { loading: () => <PanelLoading /> }
);
const TeamPanel = dynamic(
  () => import("./TeamPanel").then((m) => m.TeamPanel),
  { loading: () => <PanelLoading /> }
);
const InquiriesPanel = dynamic(
  () => import("./InquiriesPanel").then((m) => m.InquiriesPanel),
  { loading: () => <PanelLoading /> }
);
const SettingsPanel = dynamic(
  () => import("./SettingsPanel").then((m) => m.SettingsPanel),
  { loading: () => <PanelLoading /> }
);
const MediaPanel = dynamic(
  () => import("./MediaPanel").then((m) => m.MediaPanel),
  { loading: () => <PanelLoading /> }
);
const SecurityPanel = dynamic(
  () => import("./SecurityPanel").then((m) => m.SecurityPanel),
  { loading: () => <PanelLoading /> }
);

const NAV_TABS: Array<{
  id: CmsTabId;
  label: string;
  icon: typeof LayoutDashboard;
}> = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "projects", label: "Projects", icon: Building2 },
  { id: "services", label: "Services", icon: Compass },
  { id: "articles", label: "Journal", icon: BookOpen },
  { id: "team", label: "Team", icon: Users },
  { id: "inquiries", label: "Inquiries", icon: Inbox },
  { id: "settings", label: "Site Settings", icon: Settings },
  { id: "media", label: "Media Library", icon: ImageIcon },
  { id: "security", label: "Access & Security", icon: Shield },
];

interface CmsDashboardShellProps {
  initialAdminPath: string;
  initialUsername: string;
  initialTab?: CmsTabId;
}

export function CmsDashboardShell({
  initialAdminPath,
  initialUsername,
  initialTab = "overview",
}: CmsDashboardShellProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<CmsTabId>(initialTab);
  const [adminPath, setAdminPath] = useState(initialAdminPath);
  const [username, setUsername] = useState(initialUsername);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const showToast = useCallback(
    (message: string, type: "success" | "error" = "success") => {
      setToast({ message, type });
      setTimeout(() => {
        setToast((prev) => (prev?.message === message ? null : prev));
      }, 4000);
    },
    []
  );

  const handleLogout = async () => {
    await fetch("/api/cms/auth/logout", { method: "POST" });
    router.refresh();
  };

  const selectTab = (id: CmsTabId) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Soft UI Studio Bar */}
      <header className="sticky top-0 z-40 neu-header">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 h-[72px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle CMS navigation"
              className="lg:hidden neu-btn inline-flex items-center justify-center h-10 w-10 rounded-full shrink-0"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>

            <div className="flex items-center gap-3 min-w-0">
              <span
                className="hidden sm:flex h-9 w-9 shrink-0 items-center justify-center rounded-full neu-dial-inner"
                aria-hidden="true"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--neu-accent)]" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-sm sm:text-base font-semibold tracking-[0.06em] text-[var(--neu-ink)] truncate">
                  NIRBHAYA GEOTECH · CMS
                </p>
                <p className="font-mono text-[10px] text-[var(--neu-muted)] truncate">
                  {adminPath} · {username}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <CmsThemeToggle />

            <Link
              href="/"
              target="_blank"
              className="neu-btn inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-[var(--neu-body)] hover:text-[var(--neu-ink)]"
            >
              <span className="hidden sm:inline">View Live Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="neu-btn inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-[var(--neu-body)] hover:text-[var(--neu-ink)]"
            >
              <LogOut className="h-3.5 w-3.5 text-[var(--neu-accent)]" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Soft Floating Toast Feedback */}
      {toast ? (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 rounded-2xl neu-surface px-4 py-3 text-xs font-semibold flex items-center gap-2.5"
          style={{
            color:
              toast.type === "error"
                ? "var(--neu-danger-text)"
                : "var(--neu-ink)",
            borderColor:
              toast.type === "error"
                ? "rgba(224, 90, 71, 0.45)"
                : "var(--neu-border)",
          }}
        >
          <span
            className="h-2 w-2 rounded-full shrink-0"
            style={{ backgroundColor: "var(--neu-accent)" }}
            aria-hidden="true"
          />
          <span>{toast.message}</span>
        </div>
      ) : null}

      <div className="flex-1 mx-auto w-full max-w-[1440px] px-4 sm:px-6 py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7">
        {/* Floating Soft UI Sidebar Navigation */}
        <aside
          className={`lg:col-span-3 xl:col-span-2 ${
            mobileMenuOpen ? "block" : "hidden lg:block"
          }`}
        >
          <nav
            aria-label="CMS modules"
            className="rounded-[24px] neu-surface p-2.5 space-y-1.5 sticky top-24"
          >
            {NAV_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => selectTab(tab.id)}
                  aria-current={active ? "page" : undefined}
                  className={`w-full flex items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${
                    active
                      ? "neu-inset-sm text-[var(--neu-ink)]"
                      : "text-[var(--neu-body)] hover:text-[var(--neu-ink)] hover:bg-[var(--neu-surface-alt)]/70"
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        active
                          ? "text-[var(--neu-accent)]"
                          : "text-[var(--neu-muted)]"
                      }`}
                    />
                    <span className="truncate">{tab.label}</span>
                  </span>
                  {active ? (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[var(--neu-accent)] shrink-0"
                      aria-hidden="true"
                    />
                  ) : null}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Active Module Workspace */}
        <main className="cms-neu-workspace lg:col-span-9 xl:col-span-10 min-w-0">
          {activeTab === "overview" && (
            <OverviewPanel adminPath={adminPath} onNavigate={selectTab} />
          )}
          {activeTab === "projects" && <ProjectsPanel onToast={showToast} />}
          {activeTab === "services" && <ServicesPanel onToast={showToast} />}
          {activeTab === "articles" && <ArticlesPanel onToast={showToast} />}
          {activeTab === "team" && <TeamPanel onToast={showToast} />}
          {activeTab === "inquiries" && <InquiriesPanel onToast={showToast} />}
          {activeTab === "settings" && <SettingsPanel onToast={showToast} />}
          {activeTab === "media" && <MediaPanel onToast={showToast} />}
          {activeTab === "security" && (
            <SecurityPanel
              currentAdminPath={adminPath}
              currentUsername={username}
              onToast={showToast}
              onConfigUpdated={(nextPath, nextUser) => {
                setAdminPath(nextPath);
                setUsername(nextUser);
              }}
            />
          )}
        </main>
      </div>
    </div>
  );
}
