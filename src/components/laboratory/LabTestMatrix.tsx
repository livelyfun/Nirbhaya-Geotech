"use client";

import { Clock, Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { LabTestCategory, LabTestItem } from "@/types/cms";

const CATEGORIES: Array<"All" | LabTestCategory> = [
  "All",
  "Soil Mechanics",
  "Rock Mechanics",
  "Field Investigation",
  "Geophysical",
];

interface LabTestMatrixProps {
  tests: LabTestItem[];
}

export function LabTestMatrix({ tests }: LabTestMatrixProps) {
  const [category, setCategory] = useState<"All" | LabTestCategory>("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return tests.filter((test) => {
      const matchCat = category === "All" || test.category === category;
      const matchQuery =
        !q ||
        test.name.toLowerCase().includes(q) ||
        test.standard.toLowerCase().includes(q) ||
        test.code.toLowerCase().includes(q) ||
        test.application.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [tests, category, search]);

  return (
    <div className="space-y-6">
      {/* Category Filters & Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter laboratory tests by discipline">
          {CATEGORIES.map((item) => {
            const active = category === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(item)}
                className={`px-3.5 py-2 rounded-sm font-mono text-xs uppercase tracking-wider transition-colors ${
                  active
                    ? "bg-[#D91E1E] text-white border border-[#D91E1E]"
                    : "bg-white text-[#2C3440] border border-[#E2DFD7] hover:border-[#0B0D10]"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="h-4 w-4 text-[#5A6472] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by test name or IS/ASTM code..."
            aria-label="Filter laboratory tests"
            className="w-full rounded-sm border border-[#E2DFD7] bg-white pl-9 pr-3 py-2 text-sm text-[#111418] placeholder:text-[#87919E] focus:outline-none focus:border-[#0B0D10]"
          />
        </div>
      </div>

      {/* Count bar */}
      <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#5A6472]">
        <span>
          {filtered.length} Standardized Test Methods Displayed
        </span>
        {(category !== "All" || search) ? (
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setSearch("");
            }}
            className="text-[#D91E1E] hover:underline"
          >
            Clear Filter
          </button>
        ) : null}
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto rounded-sm border border-[#E2DFD7] bg-white">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#0B0D10] text-white font-mono text-[11px] uppercase tracking-wider">
              <th className="py-3.5 px-4">Code</th>
              <th className="py-3.5 px-4">Test Method</th>
              <th className="py-3.5 px-4">Discipline</th>
              <th className="py-3.5 px-4">Standard Code</th>
              <th className="py-3.5 px-4">Sample Requirement</th>
              <th className="py-3.5 px-4">Turnaround</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0EEE9] text-sm">
            {filtered.map((test) => (
              <tr
                key={test.id}
                className="hover:bg-[#F8F7F4] transition-colors align-top"
              >
                <td className="py-4 px-4 font-mono text-xs font-semibold text-[#D91E1E] whitespace-nowrap">
                  {test.code}
                </td>
                <td className="py-4 px-4">
                  <p className="font-semibold text-[#111418]">{test.name}</p>
                  <p className="mt-1 text-xs text-[#5A6472]">{test.application}</p>
                </td>
                <td className="py-4 px-4 whitespace-nowrap">
                  <span className="inline-flex rounded-sm bg-[#F0EEE9] px-2.5 py-1 font-mono text-[11px] text-[#2C3440]">
                    {test.category}
                  </span>
                </td>
                <td className="py-4 px-4 font-mono text-xs text-[#111418] whitespace-nowrap">
                  {test.standard}
                </td>
                <td className="py-4 px-4 text-xs text-[#2C3440]">
                  {test.sampleType}
                </td>
                <td className="py-4 px-4 font-mono text-xs text-[#2C3440] whitespace-nowrap">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#D91E1E]" />
                    {test.turnaroundDays}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-3">
        {filtered.map((test) => (
          <div
            key={test.id}
            className="rounded-sm border border-[#E2DFD7] bg-white p-4 space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-[#D91E1E]">
                {test.code}
              </span>
              <span className="rounded-sm bg-[#F0EEE9] px-2 py-0.5 font-mono text-[10px] uppercase text-[#2C3440]">
                {test.category}
              </span>
            </div>
            <h3 className="font-display font-bold text-[#111418] text-base">
              {test.name}
            </h3>
            <p className="text-xs text-[#5A6472] leading-relaxed">
              {test.application}
            </p>
            <div className="pt-2 border-t border-[#F0EEE9] grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="block font-mono text-[10px] uppercase text-[#87919E]">
                  Standard
                </span>
                <span className="font-mono text-[#111418]">{test.standard}</span>
              </div>
              <div>
                <span className="block font-mono text-[10px] uppercase text-[#87919E]">
                  Turnaround
                </span>
                <span className="font-mono text-[#111418]">{test.turnaroundDays}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-sm border border-[#E2DFD7] bg-white p-8 text-center text-sm text-[#5A6472]">
          No laboratory or field test matches &ldquo;{search}&rdquo;. Try searching by IS 2720, ASTM, Triaxial, CBR, or ERT.
        </div>
      ) : null}
    </div>
  );
}
