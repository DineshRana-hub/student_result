"use client";

import React from "react";

export interface IFilterProps {
  academicYear?: string;
  className?: string;
  section?: string;
  examType?: string;
  search?: string;
  page?: number;
  pageSize?: number;
}

export default function FiltersBar({
  value,
  onChange,
}: {
  value: IFilterProps;
  onChange: (v: Partial<IFilterProps>) => void;
}) {
  const years = ["2022/2023", "2023/2024", "2024/2025"];
  const classes = ["Class 1", "Class 2", "Class 5", "Class 6", "Class 7", "Class 8"];
  const sections = ["A", "B", "C"];
  const exams = ["Midterm", "Final", "Quiz"];

  return (
    <div className="bg-gray-50 rounded-lg p-3 flex flex-col md:flex-row gap-3 items-start md:items-center justify-between">
      <div className="flex gap-2 flex-wrap">
        <select
          value={value.academicYear}
          onChange={(e) => onChange({ academicYear: e.target.value })}
          className="px-3 py-2 rounded-md border"
        >
          {years.map((y) => <option key={y} value={y}>{y}</option>)}
        </select>

        <select
          value={value.className}
          onChange={(e) => onChange({ className: e.target.value })}
          className="px-3 py-2 rounded-md border"
        >
          {classes.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>

        <select
          value={value.section}
          onChange={(e) => onChange({ section: e.target.value })}
          className="px-3 py-2 rounded-md border"
        >
          <option value="">All Sections</option>
          {sections.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>

        <select
          value={value.examType}
          onChange={(e) => onChange({ examType: e.target.value })}
          className="px-3 py-2 rounded-md border"
        >
          {exams.map((ex) => <option key={ex} value={ex}>{ex}</option>)}
        </select>
      </div>

      <div className="flex gap-2 items-center w-full md:w-auto">
        <input
          type="search"
          placeholder="Search student name or ID..."
          value={value.search || ""}
          onChange={(e) => onChange({ search: e.target.value })}
          className="border rounded-md px-3 py-2 flex-1 md:flex-none w-full md:w-64"
        />
        <button
          onClick={() => onChange({ page: 1 })}
          className="px-3 py-2 rounded-md border bg-white"
        >
          Filter
        </button>
      </div>
    </div>
  );
}
