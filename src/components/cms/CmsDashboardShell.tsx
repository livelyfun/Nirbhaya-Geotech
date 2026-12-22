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
import { OverviewPanel } from "./OverviewPanel";
import type { CmsTabId } from "./types";

function PanelLoading() {
  return (
    <div className="bg-white border border-[#E0E0E0] p-8 text-xs font-mono text-[#666666]">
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
    <div className="min-h-screen flex flex-col bg-[#F3F3F3]">
      <div className="h-[2px] w-full bg-[#E10600]" aria-hidden="true" />

      {/* Top Studio Bar */}
      <header className="sticky top-0 z-40 bg-[#0A0A0A] text-white border-b border-[#262626]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle CMS navigation"
              className="lg:hidden inline-flex items-center justify-center h-9 w-9 border border-[#262626] bg-[#121212]"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>

            <div>
              <p className="font-display text-sm sm:text-base font-semibold tracking-[0.06em]">
                NIRBHAYA GEOTECH · CMS
              </p>
              <p className="font-mono text-[10px] text-[#8E8E8E]">
                Route: {adminPath} · User: {username}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 border border-[#262626] bg-[#141414] hover:border-white/40 px-3 py-1.5 text-xs font-semibold text-[#D1D1D1] hover:text-white transition-colors"
            >
              <span>View Live Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 border border-[#262626] hover:border-[#E10600] px-3 py-1.5 text-xs font-semibold text-[#D1D1D1] hover:text-white transition-colors"
            >
              <LogOut className="h-3.5 w-3.5 text-[#E10600]" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Toast Feedback */}
      {toast ? (
        <div
          role="status"
          className={`fixed bottom-5 right-5 z-50 border px-4 py-3 text-xs font-semibold shadow-lg ${
            toast.type === "error"
              ? "border-[#E10600] bg-red-50 text-[#B80400]"
              : "border-[#0A0A0A] bg-[#0A0A0A] text-white"
          }`}
        >
          {toast.message}
        </div>
      ) : null}

      <div className="flex-1 mx-auto w-full max-w-[1440px] px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar Navigation */}
        <aside
          className={`lg:col-span-3 xl:col-span-2 ${
            mobileMenuOpen ? "block" : "hidden lg:block"
          }`}
        >
          <nav
            aria-label="CMS modules"
            className="bg-white border border-[#E0E0E0] divide-y divide-[#E0E0E0] sticky top-22"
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
                  className={`w-full flex items-center gap-3 px-4 py-3 text-left text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#0A0A0A] text-white border-l-4 border-l-[#E10600]"
                      : "text-[#383838] hover:bg-[#F3F3F3] hover:text-[#0A0A0A]"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      active ? "text-[#E10600]" : "text-[#666666]"
                    }`}
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Active Module Workspace */}
        <main className="lg:col-span-9 xl:col-span-10 min-w-0">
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
