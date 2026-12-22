import { NextRequest, NextResponse } from "next/server";
import { getProjects } from "@/lib/cms/repository";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const sector = searchParams.get("sector")?.trim() || "";
  const year = searchParams.get("year")?.trim() || "";
  const featured = searchParams.get("featured")?.trim() || "";
  const q = searchParams.get("q")?.trim().toLowerCase() || "";
  const pageParam = searchParams.get("page");
  const limitParam = searchParams.get("limit");

  const all = await getProjects();
  const filtered = all.filter((project) => {
    if (sector && sector !== "All" && project.sector !== sector) return false;
    if (year && year !== "All" && project.year !== year) return false;
    if (featured === "true" && !project.featured) return false;
    if (featured === "false" && project.featured) return false;
    if (q) {
      const hay = [
        project.title,
        project.location,
        project.client,
        project.scope,
        project.summary,
        ...project.services,
      ]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (pageParam || limitParam) {
    const page = Math.max(1, Number.parseInt(pageParam || "1", 10) || 1);
    const limit = Math.min(
      50,
      Math.max(1, Number.parseInt(limitParam || "6", 10) || 6)
    );
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const safePage = Math.min(page, totalPages);
    const items = filtered.slice((safePage - 1) * limit, safePage * limit);
    return NextResponse.json(
      {
        items,
        count: items.length,
        total,
        page: safePage,
        limit,
        totalPages,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600",
        },
      }
    );
  }

  return NextResponse.json(
    {
      items: filtered,
      count: filtered.length,
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600",
      },
    }
  );
}
