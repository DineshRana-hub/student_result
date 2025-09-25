"use client";

import React from "react";

const classes = Array.from({ length: 12 }, (_, i) => `Class ${i + 1}`);
const sections = ["A", "B", "C"];

export default function Filters({
  q,
  onSearch,
  classValue,
  onClassChange,
  sectionValue,
  onSectionChange,
  onExportCSV,
}: {
  q: string;
  onSearch: (v: string) => void;
  classValue: string | "all";
  onClassChange: (v: string | "all") => void;
  sectionValue: string | "all";
  onSectionChange: (v: string | "all") => void;
  onExportCSV: () => void;
}) {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm flex flex-col sm:flex-row gap-3 items-center">
      <div className="flex gap-2 w-full sm:w-auto">
        <select
          value={classValue}
          onChange={(e) => onClassChange(e.target.value as any)}
          className="rounded-lg border px-3 py-2"
        >
          <option value="all">All Classes</option>
          {classes.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={sectionValue}
          onChange={(e) => onSectionChange(e.target.value as any)}
          className="rounded-lg border px-3 py-2"
        >
          <option value="all">All Sections</option>
          {sections.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="flex-1 min-w-0">
        <input
          value={q}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search by name or student ID..."
          className="w-full rounded-lg border px-3 py-2 shadow-sm"
        />
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onExportCSV}
          className="px-3 py-2 rounded-lg border hover:bg-gray-50"
          title="Export CSV"
        >
          Export CSV
        </button>

        <button className="px-3 py-2 rounded-lg border hover:bg-gray-50" title="More filters">
          {/* filter icon */}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M3 5h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M6 12h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M10 19h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
