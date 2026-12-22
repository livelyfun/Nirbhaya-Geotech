import type { Metadata } from "next";
import { headers } from "next/headers";
import { Suspense } from "react";
import { CmsDashboardShell } from "@/components/cms/CmsDashboardShell";
import { CmsLoginView } from "@/components/cms/CmsLoginView";
import type { CmsTabId } from "@/components/cms/types";
import { getAuthenticatedCmsSession } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Studio CMS | Nirbhaya Geotech Engineering",
  robots: { index: false, follow: false },
};

const VALID_TABS = new Set<CmsTabId>([
  "overview",
  "projects",
  "services",
  "articles",
  "team",
  "inquiries",
  "settings",
  "media",
  "security",
]);

export async function CmsEntry({
  tabParam,
}: {
  tabParam?: string;
}) {
  const [hdrs, session] = await Promise.all([
    headers(),
    getAuthenticatedCmsSession(),
  ]);

  const adminBase = hdrs.get("x-nirbhaya-admin-base") || "/admin";

  if (!session) {
    return <CmsLoginView adminBase={adminBase} />;
  }

  const initialTab: CmsTabId =
    tabParam && VALID_TABS.has(tabParam as CmsTabId)
      ? (tabParam as CmsTabId)
      : "overview";

  return (
    <CmsDashboardShell
      initialAdminPath={session.adminPath}
      initialUsername={session.username}
      initialTab={initialTab}
    />
  );
}

export default function CmsInternalPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-transparent text-xs font-mono text-[var(--neu-muted)]">
          Loading Nirbhaya Studio CMS...
        </div>
      }
    >
      <CmsEntry />
    </Suspense>
  );
}
