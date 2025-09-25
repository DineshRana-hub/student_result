"use client";

import React, { useEffect, useState } from "react";
import { fetchStudents } from "@/services/studentService";
import Filters from "./Filters";
import StudentTable from "./StudentTable";
import Pagination from "./Pagination";


export default function StudentListClient() {
  const [students, setStudents] = useState<IStudent[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [total, setTotal] = useState(0);

  // filters
  const [q, setQ] = useState("");
  const [className, setClassName] = useState<string | "all">("all");
  const [section, setSection] = useState<string | "all">("all");

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetchStudents({
        page,
        pageSize,
        q,
        className: className === "all" ? undefined : className,
        section: section === "all" ? undefined : section,
      });
      setStudents(res.data);
      setTotal(res.total);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setPage(1); // reset to first when filters change
  }, [q, className, section]);

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, pageSize, q, className, section]);

  const handleExportCSV = () => {
    if (!students.length) return;
    const header = [
      "Student ID",
      "Name",
      "Class",
      "Section",
      "Guardian",
      "Contact",
      "Enrollment Date",
      "Status",
    ];
    const rows = students.map((s) => [
      s.studentId,
      `${s.firstName} ${s.lastName ?? ""}`.trim(),
      s.className,
      s.section ?? "",
      s.guardianName ?? "",
      s.contactNumber ?? "",
      s.enrollmentDate ? new Date(s.enrollmentDate).toLocaleDateString() : "",
      s.status,
    ]);
    const csv = [header, ...rows].map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `students_page_${page}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex-1">
          <Filters
            q={q}
            onSearch={setQ}
            classValue={className}
            onClassChange={setClassName}
            sectionValue={section}
            onSectionChange={setSection}
            onExportCSV={handleExportCSV}
          />
        </div>

        <div className="flex items-center gap-2">
          <button className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">
            Add New Student
          </button>
        </div>
      </div>

      <div>
        {loading ? (
          <div className="p-8 text-center">Loading…</div>
        ) : (
          <>
            <StudentTable students={students} />
            <div className="mt-4">
              <Pagination
                page={page}
                total={total}
                pageSize={pageSize}
                onPageChange={setPage}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
