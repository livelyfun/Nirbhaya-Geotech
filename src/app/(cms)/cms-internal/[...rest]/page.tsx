import type { Metadata } from "next";
import { Suspense } from "react";
import { CmsEntry } from "../page";

export const metadata: Metadata = {
  title: "Studio CMS | Nirbhaya Geotech Engineering",
  robots: { index: false, follow: false },
};

async function CmsSubrouteResolver({
  params,
}: {
  params: Promise<{ rest: string[] }>;
}) {
  const { rest } = await params;
  const tabParam = rest[0]?.toLowerCase();
  return <CmsEntry tabParam={tabParam} />;
}

export default function CmsInternalSubPage({
  params,
}: {
  params: Promise<{ rest: string[] }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-transparent text-xs font-mono text-[var(--neu-muted)]">
          Loading Nirbhaya Studio CMS...
        </div>
      }
    >
      <CmsSubrouteResolver params={params} />
    </Suspense>
  );
}
