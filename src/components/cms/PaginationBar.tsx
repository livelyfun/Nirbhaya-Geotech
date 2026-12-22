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
    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--neu-rule)] pt-4 text-xs">
      <span className="text-[var(--neu-muted)]">
        Showing {start}–{end} of {total} {itemLabel} (Page {page} of {totalPages})
      </span>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page <= 1}
          className="neu-btn inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 font-semibold disabled:opacity-40 disabled:pointer-events-none"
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
            className={`min-w-[2.1rem] h-[2.1rem] rounded-full px-2 font-mono font-semibold flex items-center justify-center ${
              num === page ? "neu-btn-accent" : "neu-btn"
            }`}
          >
            {num}
          </button>
        ))}

        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          disabled={page >= totalPages}
          className="neu-btn inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 font-semibold disabled:opacity-40 disabled:pointer-events-none"
        >
          Next
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
