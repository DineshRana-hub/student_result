// components/results/add/MarksTable.tsx
"use client";

import React, { useMemo } from "react";
import type { ISubjectItem } from "./SubjectsPanel";

export interface IStudentRow {
  studentId: string;
  roll: string;
  studentName: string;
  enrollmentId: string;
}

export default function MarksTable({
  students,
  subjects,
  marks,
  onMarksChange,
}: {
  students: IStudentRow[];
  subjects: ISubjectItem[];
  marks: Record<string, Record<string, { theory?: number; practical?: number }>>;
  onMarksChange: (studentId: string, subjectCode: string, theory?: number, practical?: number) => void;
}) {
  const subjectCols = useMemo(() => subjects.map((s) => s.code), [subjects]);

  return (
    <div className="overflow-auto">
      <table className="min-w-full border-collapse">
        <thead className="sticky top-0 bg-white">
          <tr>
            <th className="px-3 py-2 w-20 border-b">Roll</th>
            <th className="px-3 py-2 w-56 border-b">Student</th>

            {subjects.map((sub) => (
              <th key={sub.code} className="px-3 py-2 text-center border-b">
                <div className="whitespace-nowrap font-medium">{sub.name}</div>
                <div className="text-xs text-gray-500">{sub.code}</div>
              </th>
            ))}

            <th className="px-3 py-2 border-b w-24">Grand Total</th>
          </tr>
          <tr>
            <th />
            <th />
            {subjects.map((sub) => (
              <th key={sub.code} className="px-3 py-1 text-center border-b text-xs">
                <div className="grid grid-cols-3 gap-1 items-center">
                  <div>Th</div>
                  <div>Pr</div>
                  <div>Total</div>
                </div>
              </th>
            ))}
            <th />
          </tr>
        </thead>

        <tbody>
          {students.map((stu, idx) => {
            const rowMarks = marks[stu.studentId] || {};
            const grandTotal = subjects.reduce((acc, s) => {
              const m = rowMarks[s.code] ?? { theory: 0, practical: 0 };
              return acc + (Number(m.theory || 0) + Number(m.practical || 0));
            }, 0);

            return (
              <tr key={stu.studentId} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                <td className="px-3 py-2 border-b align-top">{stu.roll}</td>
                <td className="px-3 py-2 border-b align-top">{stu.studentName}</td>

                {subjects.map((sub) => {
                  const m = rowMarks[sub.code] ?? { theory: 0, practical: 0 };
                  return (
                    <td key={sub.code} className="px-3 py-2 border-b align-top">
                      <div className="grid grid-cols-3 gap-2 items-center">
                        <input
                          type="number"
                          value={m.theory ?? 0}
                          min={0}
                          max={100}
                          onChange={(e) => onMarksChange(stu.studentId, sub.code, Number(e.target.value), m.practical)}
                          className="w-full text-sm px-2 py-1 border rounded"
                        />
                        <input
                          type="number"
                          value={m.practical ?? 0}
                          min={0}
                          max={100}
                          onChange={(e) => onMarksChange(stu.studentId, sub.code, m.theory, Number(e.target.value))}
                          className="w-full text-sm px-2 py-1 border rounded"
                        />
                        <div className="w-full text-center text-sm px-2 py-1 bg-gray-100 rounded">{(Number(m.theory || 0) + Number(m.practical || 0))}</div>
                      </div>
                    </td>
                  );
                })}

                <td className="px-3 py-2 border-b align-top text-right font-medium">{grandTotal}</td>
              </tr>
            );
          })}

          {students.length === 0 && (
            <tr>
              <td colSpan={3 + subjectCols.length} className="p-6 text-center text-gray-500">No students for selected class/section.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
