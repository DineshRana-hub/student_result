"use client";

import React from "react";

import SimpleLineChart from "./SimpleLineChart";

export default function ResultsPanel({ results, chartData }: { results: IExamRecord[]; chartData: { label: string; value: number }[] }) {
  return (
    <div className="space-y-4">
      <div className="overflow-x-auto rounded-lg border bg-white">
        <table className="w-full min-w-[700px]">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left">Exam</th>
              <th className="px-4 py-3 text-left">Year</th>
              <th className="px-4 py-3 text-left">Subjects</th>
              <th className="px-4 py-3 text-left">Total</th>
              <th className="px-4 py-3 text-left">Grade</th>
              <th className="px-4 py-3 text-left">Remarks</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r) => (
              <tr key={r.examType + r.academicYear} className="border-t hover:bg-gray-50">
                <td className="px-4 py-3">{r.examType}</td>
                <td className="px-4 py-3">{r.academicYear}</td>
                <td className="px-4 py-3">
                  {r.subjects.map((s) => (
                    <div key={s.name} className="text-sm">{s.name}: {s.mark}</div>
                  ))}
                </td>
                <td className="px-4 py-3">{r.total ?? r.subjects.reduce((a,b)=>a+b.mark,0)}</td>
                <td className="px-4 py-3">{r.grade ?? "-"}</td>
                <td className="px-4 py-3">{r.remarks ?? "-"}</td>
              </tr>
            ))}
            {results.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-sm text-gray-500">No results available.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="bg-white rounded-lg p-4 border">
        <h3 className="text-sm font-medium mb-3">Performance (Total marks)</h3>
        <SimpleLineChart data={chartData} />
      </div>
    </div>
  );
}
