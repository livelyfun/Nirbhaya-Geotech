import { NextRequest, NextResponse } from "next/server";
import { getServices } from "@/lib/cms/repository";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const featured = searchParams.get("featured")?.trim() || "";
  const q = searchParams.get("q")?.trim().toLowerCase() || "";
  const pageParam = searchParams.get("page");
  const limitParam = searchParams.get("limit");

  const all = await getServices();
  const filtered = all.filter((service) => {
    if (featured === "true" && !service.featured) return false;
    if (featured === "false" && service.featured) return false;
    if (q) {
      const hay = [
        service.title,
        service.shortTitle,
        service.summary,
        service.description,
        ...service.standards,
        ...service.deliverables,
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
