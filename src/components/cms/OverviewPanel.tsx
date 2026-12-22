"use client";

import {
  ArrowRight,
  BookOpen,
  Building2,
  Compass,
  Image as ImageIcon,
  Inbox,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { CmsTabId } from "./types";

interface OverviewData {
  counts: {
    projects: number;
    services: number;
    articles: number;
    team: number;
    media: number;
    inquiriesTotal: number;
    inquiriesNew: number;
  };
  recentInquiries: Array<{
    id: number;
    referenceCode: string;
    fullName: string;
    organization: string;
    email: string;
    phone: string;
    serviceSlug: string;
    sector: string;
    siteLocation: string;
    status: string;
    createdAt: string;
  }>;
}

interface OverviewPanelProps {
  adminPath: string;
  onNavigate: (tab: CmsTabId) => void;
}

export function OverviewPanel({ adminPath, onNavigate }: OverviewPanelProps) {
  const [data, setData] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/cms/overview")
      .then((r) => r.json())
      .then((d) => setData(d as OverviewData))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="rounded-[24px] neu-surface p-8 text-sm text-[var(--neu-muted)]">
        Loading practice metrics...
      </div>
    );
  }

  const counts = data?.counts ?? {
    projects: 0,
    services: 0,
    articles: 0,
    team: 0,
    media: 0,
    inquiriesTotal: 0,
    inquiriesNew: 0,
  };

  const cards = [
    {
      label: "New Inquiries",
      value: counts.inquiriesNew,
      sub: `${counts.inquiriesTotal} total requests`,
      icon: Inbox,
      tab: "inquiries" as CmsTabId,
      highlight: counts.inquiriesNew > 0,
    },
    {
      label: "Case Studies",
      value: counts.projects,
      sub: "Published projects",
      icon: Building2,
      tab: "projects" as CmsTabId,
    },
    {
      label: "Services",
      value: counts.services,
      sub: "Engineering & design disciplines",
      icon: Compass,
      tab: "services" as CmsTabId,
    },
    {
      label: "Journal Articles",
      value: counts.articles,
      sub: "Groundwork field notes",
      icon: BookOpen,
      tab: "articles" as CmsTabId,
    },
    {
      label: "Team Members",
      value: counts.team,
      sub: "Practice leadership",
      icon: Users,
      tab: "team" as CmsTabId,
    },
    {
      label: "Media Assets",
      value: counts.media,
      sub: "Cloudinary library items",
      icon: ImageIcon,
      tab: "media" as CmsTabId,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] neu-surface p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--neu-accent)]">
            Practice Control Desk
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-[var(--neu-ink)]">
            Content &amp; Engineering Inquiries
          </h2>
          <p className="mt-1.5 text-xs text-[var(--neu-muted)] leading-relaxed">
            Active hidden CMS path:{" "}
            <span className="font-mono font-semibold text-[var(--neu-ink)]">
              {adminPath}
            </span>
            . All edits immediately revalidate cached public pages.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate("projects")}
            className="neu-btn-accent inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.06em]"
          >
            Manage Projects
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate("security")}
            className="neu-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.06em]"
          >
            Access &amp; Security
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <button
              key={c.label}
              type="button"
              onClick={() => onNavigate(c.tab)}
              className="group text-left rounded-[22px] neu-surface p-5 transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 flex items-start justify-between gap-4"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--neu-muted)]">
                  {c.label}
                </p>
                <p
                  className={`mt-2 font-display text-3xl font-semibold tabular-nums ${
                    c.highlight
                      ? "text-[var(--neu-accent)]"
                      : "text-[var(--neu-ink)]"
                  }`}
                >
                  {c.value}
                </p>
                <p className="mt-1 text-xs text-[var(--neu-muted)]">{c.sub}</p>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full neu-inset-sm">
                <Icon
                  className={`h-5 w-5 ${
                    c.highlight
                      ? "text-[var(--neu-accent)]"
                      : "text-[var(--neu-body)] group-hover:text-[var(--neu-accent)]"
                  } transition-colors`}
                />
              </span>
            </button>
          );
        })}
      </div>

      <div className="rounded-[26px] neu-surface p-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-sans text-base font-semibold text-[var(--neu-ink)]">
            Recent Client Inquiries
          </h3>
          <button
            type="button"
            onClick={() => onNavigate("inquiries")}
            className="neu-btn rounded-full px-3.5 py-1.5 text-xs font-semibold text-[var(--neu-accent)]"
          >
            View All →
          </button>
        </div>

        {!data?.recentInquiries?.length ? (
          <p className="text-xs text-[var(--neu-muted)] py-5 border-t border-[var(--neu-rule)]">
            No inquiries received yet. Submissions from /contact appear here
            with a unique NGE reference code.
          </p>
        ) : (
          <div className="overflow-x-auto border-t border-[var(--neu-rule)]">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--neu-rule)] text-[var(--neu-muted)] uppercase tracking-[0.06em]">
                  <th className="py-3 pr-4">Reference</th>
                  <th className="py-3 pr-4">Client</th>
                  <th className="py-3 pr-4">Site Location</th>
                  <th className="py-3 pr-4">Sector</th>
                  <th className="py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--neu-rule)]">
                {data.recentInquiries.map((inq) => (
                  <tr key={inq.id}>
                    <td className="py-3 pr-4 font-mono font-semibold text-[var(--neu-ink)]">
                      {inq.referenceCode}
                    </td>
                    <td className="py-3 pr-4">
                      <span className="font-semibold text-[var(--neu-ink)]">
                        {inq.fullName}
                      </span>
                      <span className="block text-[11px] text-[var(--neu-muted)]">
                        {inq.email}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-[var(--neu-body)]">
                      {inq.siteLocation}
                    </td>
                    <td className="py-3 pr-4 text-[var(--neu-body)]">
                      {inq.sector}
                    </td>
                    <td className="py-3">
                      <span
                        className="inline-block rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase font-semibold"
                        style={
                          inq.status === "new"
                            ? {
                                backgroundColor: "var(--neu-accent-soft)",
                                color: "var(--neu-accent)",
                              }
                            : {
                                backgroundColor: "var(--neu-inset-bg)",
                                color: "var(--neu-body)",
                              }
                        }
                      >
                        {inq.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
