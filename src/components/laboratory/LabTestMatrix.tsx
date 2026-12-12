"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { LabTestCategory, LabTestItem } from "@/types/cms";

const CATEGORIES: Array<"All" | LabTestCategory> = [
  "All",
  "Soil Mechanics",
  "Field Investigation",
  "Concrete & Steel",
  "Surveying",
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
      {/* Category Tabs & Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 border-b border-[#E0E0E0] pb-3">
        <div
          className="flex flex-wrap items-center gap-x-6 gap-y-2"
          role="tablist"
          aria-label="Filter laboratory tests by discipline"
        >
          {CATEGORIES.map((item) => {
            const active = category === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(item)}
                className={`pb-2.5 text-sm font-semibold border-b-2 transition-colors ${
                  active
                    ? "border-[#E10600] text-[#0A0A0A]"
                    : "border-transparent text-[#666666] hover:text-[#0A0A0A]"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="h-4 w-4 text-[#666666] absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by test name, IS/ASTM code or survey..."
            aria-label="Filter laboratory tests"
            className="w-full border-b border-[#C8C8C8] bg-transparent pl-6 pr-2 py-2 text-sm text-[#0A0A0A] placeholder:text-[#666666] focus:outline-none focus:border-[#0A0A0A]"
          />
        </div>
      </div>

      {/* Count bar */}
      <div className="flex items-center justify-between text-xs text-[#666666]">
        <span>{filtered.length} standardized test methods displayed</span>
        {category !== "All" || search ? (
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setSearch("");
            }}
            className="text-[#CC0000] font-semibold hover:underline"
          >
            Clear filter
          </button>
        ) : null}
      </div>

      {/* Desktop Architectural Table */}
      <div className="hidden md:block overflow-x-auto bg-white border-b border-[#E0E0E0]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#F3F3F3] border-y border-[#0A0A0A] text-[#0A0A0A] text-xs font-semibold uppercase tracking-[0.08em]">
              <th className="py-3.5 px-4">Code</th>
              <th className="py-3.5 px-4">Test Method</th>
              <th className="py-3.5 px-4">Discipline</th>
              <th className="py-3.5 px-4">Standard Code</th>
              <th className="py-3.5 px-4">Sample Requirement</th>
              <th className="py-3.5 px-4">Turnaround</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E0E0E0] text-sm">
            {filtered.map((test) => (
              <tr
                key={test.id}
                className="hover:bg-[#F3F3F3]/70 transition-colors align-top"
              >
                <td className="py-4 px-4 font-mono text-xs font-medium text-[#CC0000] whitespace-nowrap">
                  {test.code}
                </td>
                <td className="py-4 px-4">
                  <p className="font-semibold text-[#0A0A0A]">{test.name}</p>
                  <p className="mt-1 text-xs text-[#383838]">
                    {test.application}
                  </p>
                </td>
                <td className="py-4 px-4 whitespace-nowrap text-xs text-[#383838]">
                  {test.category}
                </td>
                <td className="py-4 px-4 font-mono text-xs text-[#0A0A0A] whitespace-nowrap">
                  {test.standard}
                </td>
                <td className="py-4 px-4 text-xs text-[#383838]">
                  {test.sampleType}
                </td>
                <td className="py-4 px-4 font-mono text-xs text-[#0A0A0A] whitespace-nowrap">
                  {test.turnaroundDays}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Clean List View */}
      <div className="md:hidden border-t border-[#E0E0E0] divide-y divide-[#E0E0E0]">
        {filtered.map((test) => (
          <div key={test.id} className="py-5 space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-mono font-medium text-[#CC0000]">
                {test.code}
              </span>
              <span className="text-[#666666]">{test.category}</span>
            </div>
            <h3 className="font-sans text-base font-semibold text-[#0A0A0A]">
              {test.name}
            </h3>
            <p className="text-xs text-[#383838] leading-relaxed">
              {test.application}
            </p>
            <div className="pt-2 grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="block text-[11px] text-[#666666]">
                  Standard
                </span>
                <span className="font-mono text-[#0A0A0A]">
                  {test.standard}
                </span>
              </div>
              <div>
                <span className="block text-[11px] text-[#666666]">
                  Turnaround
                </span>
                <span className="font-mono text-[#0A0A0A]">
                  {test.turnaroundDays}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="border-y border-[#E0E0E0] py-10 text-center text-sm text-[#383838]">
          No test matches &ldquo;{search}&rdquo;. Try searching by IS 2720,
          ASTM, Triaxial, CBR, Concrete or Survey.
        </div>
      ) : null}
    </div>
  );
}
