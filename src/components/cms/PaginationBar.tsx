"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationBarProps {
  page: number;
  totalPages: number;
  total: number;
  limit: number;
  itemLabel?: string;
  onPageChange: (nextPage: number) => void;
}

export function PaginationBar({
  page,
  totalPages,
  total,
  limit,
  itemLabel = "items",
  onPageChange,
}: PaginationBarProps) {
  if (total === 0) return null;
  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E0E0E0] pt-4 text-xs">
      <span className="text-[#666666]">
        Showing {start}–{end} of {total} {itemLabel} (Page {page} of {totalPages})
      </span>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page <= 1}
          className="inline-flex items-center gap-1 border border-[#C8C8C8] bg-white px-2.5 py-1.5 font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] disabled:opacity-40 disabled:pointer-events-none"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Prev
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => onPageChange(num)}
            aria-current={num === page ? "page" : undefined}
            className={`min-w-[2rem] border px-2 py-1.5 font-mono font-semibold ${
              num === page
                ? "border-[#E10600] bg-[#E10600] text-white"
                : "border-[#C8C8C8] bg-white text-[#0A0A0A] hover:border-[#0A0A0A]"
            }`}
          >
            {num}
          </button>
        ))}

        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          disabled={page >= totalPages}
          className="inline-flex items-center gap-1 border border-[#C8C8C8] bg-white px-2.5 py-1.5 font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] disabled:opacity-40 disabled:pointer-events-none"
        >
          Next
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
