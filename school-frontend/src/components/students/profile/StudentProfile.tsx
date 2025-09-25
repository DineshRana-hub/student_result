"use client";

import React, { useMemo, useState } from "react";

import { mockStudent } from "@/data/studentDetail";
import StudentCard from "@/components/students/profile/StudentCard";
import Tabs from "@/components/students/profile/Tabs";
import EnrollmentPanel from "./enrollment/EnrollmentHistroy";
import ResultsPanel from "@/components/students/profile/ResultsPanel";
import { Pencil } from "lucide-react";

export default function StudentProfileClient({ studentId }: { studentId: string }) {
  // for demo we use mockStudent — replace with fetch call to /api/students/:id
  const [student] = useState<IStudentProfile>(mockStudent);
  const [activeTab, setActiveTab] = useState<"enrollment" | "results">("enrollment");

  // compute performance points (map results -> numeric grade)
  const gradePoints = useMemo(() => {
    // simple: use total (if present) as y value
    return (student.results || []).map((r: IExamRecord) => ({
      label: `${r.examType} ${r.academicYear}`,
      value: r.total ?? r.subjects.reduce((a, b) => a + b.mark, 0),
    }));
  }, [student]);

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h1 className="text-2xl font-semibold">Student Profile</h1>
          <p className="text-sm text-muted-foreground">View student details and academic history.</p>
        </div>

        <div className="flex items-center gap-2">
          <button className="px-3 py-2 rounded-lg border hover:bg-gray-50 flex items-center gap-2">
            <Pencil className="w-4 h-4" /> Edit
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
  {/* Left: student card */}
  <div className="lg:col-span-1">
    <StudentCard student={student} />
  </div>

  {/* Right: tabs + content */}
  <div className="lg:col-span-3 space-y-4">
    <Tabs active={activeTab} onChange={setActiveTab} />
    <div className="bg-white rounded-2xl shadow p-4">
      {activeTab === "enrollment" ? (
        <EnrollmentPanel student={student} />
      ) : (
        <ResultsPanel results={student.results || []} chartData={gradePoints} />
      )}
    </div>
  </div>
</div>

    </div>
  );
}
