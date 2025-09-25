"use client";

import React, { useMemo, useState } from "react";
import { Eye, Edit3, Trash2 } from "lucide-react";

export interface ISubjectMark {
  name: string;
  theory?: number;
  practical?: number;
  total?: number;
}
export interface IStudentResult {
  studentId: string;
  roll: string;
  studentName: string;
  totalMarks: number;
  percentage: number;
  grade: string;
  status: "Pass" | "Fail";
  subjects: ISubjectMark[];
  academicYear?: string;
  className?: string;
  section?: string;
  examType?: string;
}

export default function ResultsTable({
  loading,
  items,
  subjectColumns,
  page,
  pageSize,
  total,
  onPageChange,
  onRefresh,
}: {
  loading: boolean;
  items: IStudentResult[];
  subjectColumns: string[]; // dynamic subject names
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (p: number) => void;
  onRefresh: () => void;
}) {
  const [selected, setSelected] = useState<Record<string, boolean>>({});
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const toggle = (id: string) =>
    setSelected((s) => ({ ...s, [id]: !s[id] }));

  const subjectMap = useMemo(() => {
    // For quick lookup by student: subject name -> mark
    const map = new Map<string, Record<string, number>>();
    items.forEach((it) => {
      const r: Record<string, number> = {};
      it.subjects.forEach((s) => {
        r[s.name] = s.total ?? ((s.theory || 0) + (s.practical || 0));
      });
      map.set(it.studentId, r);
    });
    return map;
  }, [items]);

  return (
    <div>
      <div className="overflow-x-auto border rounded-lg">
        <table className="min-w-full table-auto">
          <thead className="bg-white sticky top-0">
            <tr className="text-left">
              <th className="px-3 py-2 w-10">
                <input
                  type="checkbox"
                  checked={items.length > 0 && items.every(i => selected[i.studentId])}
                  onChange={(e) => {
                    if (e.target.checked) {
                      const all = Object.fromEntries(items.map(i => [i.studentId, true]));
                      setSelected(all);
                    } else {
                      setSelected({});
                    }
                  }}
                />
              </th>
              <th className="px-3 py-2">Roll</th>
              <th className="px-3 py-2">Student</th>
              

              {subjectColumns.map((sub) => (
                <th key={sub} className="px-3 py-2 text-center">{sub}</th>
              ))}

            
              <th className="px-3 py-2 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={10 + subjectColumns.length} className="p-6 text-center">Loading…</td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={10 + subjectColumns.length} className="p-6 text-center">No results</td>
              </tr>
            ) : items.map((r) => (
              <tr key={r.studentId} className="hover:bg-gray-50 border-b">
                <td className="px-3 py-2">
                  <input type="checkbox" checked={!!selected[r.studentId]} onChange={() => toggle(r.studentId)} />
                </td>
                <td className="px-3 py-2">{r.roll}</td>
                <td className="px-3 py-2">{r.studentName}</td>
             

                {subjectColumns.map((sub) => (
                  <td key={sub} className="px-3 py-2 text-center">
                    {subjectMap.get(r.studentId)?.[sub] ?? "-"}
                  </td>
                ))}

                
               
                <td className="px-3 py-2 text-right">
                  <div className="inline-flex gap-2">
                    <button className="p-1 rounded hover:bg-gray-100"><Eye className="w-4 h-4" /></button>
                    <button className="p-1 rounded hover:bg-gray-100"><Edit3 className="w-4 h-4" /></button>
                    <button className="p-1 rounded hover:bg-gray-100"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-3">
        <div className="text-sm text-muted-foreground">Showing {items.length} of {total} students</div>
        <div className="inline-flex items-center gap-2">
          <button
            onClick={() => onPageChange(Math.max(1, page - 1))}
            disabled={page === 1}
            className="px-3 py-1 rounded border disabled:opacity-50"
          >
            Prev
          </button>
          <div className="px-3 py-1 rounded border">{page} / {totalPages}</div>
          <button
            onClick={() => onPageChange(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
            className="px-3 py-1 rounded border disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
