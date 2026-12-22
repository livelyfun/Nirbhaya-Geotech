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
      <div className="bg-white border border-[#E0E0E0] p-8 text-sm text-[#666666]">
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
      <div className="bg-white border border-[#E0E0E0] border-t-2 border-t-[#0A0A0A] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#CC0000]">
            Practice Control Desk
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-[#0A0A0A]">
            Content &amp; Engineering Inquiries
          </h2>
          <p className="mt-1 text-xs text-[#666666]">
            Active hidden CMS path:{" "}
            <span className="font-mono font-semibold text-[#0A0A0A]">
              {adminPath}
            </span>
            . All edits immediately revalidate cached public pages.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onNavigate("projects")}
            className="inline-flex items-center gap-1.5 bg-[#E10600] hover:bg-[#B80400] px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-white"
          >
            Manage Projects
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate("security")}
            className="inline-flex items-center gap-1.5 border border-[#0A0A0A] bg-white hover:bg-[#0A0A0A] hover:text-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] transition-colors"
          >
            Access &amp; Path Security
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <button
              key={c.label}
              type="button"
              onClick={() => onNavigate(c.tab)}
              className="text-left bg-white border border-[#E0E0E0] hover:border-[#0A0A0A] p-5 transition-colors flex items-start justify-between gap-4"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#666666]">
                  {c.label}
                </p>
                <p
                  className={`mt-2 font-display text-3xl font-semibold tabular-nums ${
                    c.highlight ? "text-[#E10600]" : "text-[#0A0A0A]"
                  }`}
                >
                  {c.value}
                </p>
                <p className="mt-1 text-xs text-[#666666]">{c.sub}</p>
              </div>
              <Icon className="h-5 w-5 text-[#666666] shrink-0" />
            </button>
          );
        })}
      </div>

      <div className="bg-white border border-[#E0E0E0] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-sans text-base font-semibold text-[#0A0A0A]">
            Recent Client Inquiries
          </h3>
          <button
            type="button"
            onClick={() => onNavigate("inquiries")}
            className="text-xs font-semibold text-[#CC0000] hover:underline"
          >
            View All Inquiries →
          </button>
        </div>

        {!data?.recentInquiries?.length ? (
          <p className="text-xs text-[#666666] py-4 border-t border-[#E0E0E0]">
            No inquiries received yet. Submissions from /contact appear here
            with a unique NGE reference code.
          </p>
        ) : (
          <div className="overflow-x-auto border-t border-[#E0E0E0]">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#E0E0E0] text-[#666666] uppercase tracking-[0.06em]">
                  <th className="py-2.5 pr-4">Reference</th>
                  <th className="py-2.5 pr-4">Client</th>
                  <th className="py-2.5 pr-4">Site Location</th>
                  <th className="py-2.5 pr-4">Sector</th>
                  <th className="py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E0E0]">
                {data.recentInquiries.map((inq) => (
                  <tr key={inq.id}>
                    <td className="py-3 pr-4 font-mono font-semibold text-[#0A0A0A]">
                      {inq.referenceCode}
                    </td>
                    <td className="py-3 pr-4">
                      <span className="font-semibold text-[#0A0A0A]">
                        {inq.fullName}
                      </span>
                      <span className="block text-[11px] text-[#666666]">
                        {inq.email}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-[#383838]">
                      {inq.siteLocation}
                    </td>
                    <td className="py-3 pr-4 text-[#383838]">{inq.sector}</td>
                    <td className="py-3">
                      <span
                        className={`inline-block px-2 py-0.5 font-mono text-[10px] uppercase ${
                          inq.status === "new"
                            ? "bg-[#E10600]/10 text-[#CC0000] font-semibold"
                            : "bg-[#F3F3F3] text-[#383838]"
                        }`}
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
