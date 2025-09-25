// components/results/add/AddResultPage.tsx
"use client";

import React, { useEffect, useMemo, useState } from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import SubjectsPanel, { ISubjectItem } from "./SubjectsPanel";
import MarksTable, { IStudentRow } from "./MarksTable";
import { fetchStudentsByClassMock } from "@/services/studentService2";
import { createResultsMock } from "@/services/resultService2";
import { ChevronRight } from "lucide-react";

const YEARS = ["2022/2023", "2023/2024", "2024/2025"];
const EXAMS = ["Midterm", "Final", "Quiz"];
const CLASSES = ["Class 1", "Class 2", "Class 5", "Class 6", "Class 7", "Class 8"];
const SECTIONS = ["A", "B", "C"];
const TERMS = ["1", "2", "3"];

/**
 * Page: Add New Result
 */
export default function AddResultPage() {
  // top form
  const [academicYear, setAcademicYear] = useState(YEARS[2]);
  const [examType, setExamType] = useState(EXAMS[0]);
  const [className, setClassName] = useState(CLASSES[3]);
  const [section, setSection] = useState(SECTIONS[0]);
  const [term, setTerm] = useState(TERMS[0]);

  // subjects management
  const [subjects, setSubjects] = useState<ISubjectItem[]>([
    // default example
    { id: "MATH", name: "Mathematics", code: "MATH", theoryCode: "MATH-T", practicalCode: "MATH-P" },
    { id: "SCI", name: "Science", code: "SCI", theoryCode: "SCI-T", practicalCode: "SCI-P" },
  ]);

  // students for selected class & section (mock fetch)
  const [students, setStudents] = useState<IStudentRow[]>([]);
  const [loadingStudents, setLoadingStudents] = useState(false);

  // marks matrix: studentId -> subjectCode -> { theory, practical }
  // we'll keep marks in MarksTable component and return via callback on change
  const [marksByStudent, setMarksByStudent] = useState<Record<string, Record<string, { theory?: number; practical?: number }>>>({});

  // load students when class/section change
  useEffect(() => {
    const load = async () => {
      setLoadingStudents(true);
      try {
        const s = await fetchStudentsByClassMock(className, section);
        setStudents(s);
        // initialize marksByStudent for new student list
        const initial: Record<string, any> = {};
        s.forEach((stu:any) => {
          initial[stu.studentId] = {};
          subjects.forEach((sub) => {
            initial[stu.studentId][sub.code] = { theory: 0, practical: 0 };
          });
        });
        setMarksByStudent(initial);
      } finally {
        setLoadingStudents(false);
      }
    };
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [className, section]);

  // when subjects change, expand marksByStudent structure to include new subject columns
  useEffect(() => {
    setMarksByStudent((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((sid) => {
        subjects.forEach((sub) => {
          if (!next[sid][sub.code]) next[sid][sub.code] = { theory: 0, practical: 0 };
        });
        // prune removed subjects
        Object.keys(next[sid]).forEach((code) => {
          if (!subjects.find((s) => s.code === code)) delete next[sid][code];
        });
      });
      return next;
    });
  }, [subjects]);

  const subjectCodes = useMemo(() => subjects.map((s) => s.code), [subjects]);

  // marks change callback
  const handleMarksChange = (studentId: string, subjectCode: string, theory?: number, practical?: number) => {
    setMarksByStudent((prev) => {
      const p = { ...(prev[studentId] ?? {}) };
      p[subjectCode] = { theory: theory ?? p[subjectCode]?.theory ?? 0, practical: practical ?? p[subjectCode]?.practical ?? 0 };
      return { ...prev, [studentId]: p };
    });
  };

  const handleAddSubject = (s: ISubjectItem) => {
    // prevent duplicate codes
    if (subjects.some((x) => x.code === s.code)) {
      alert("Subject code already added");
      return;
    }
    setSubjects((prev) => [...prev, s]);
  };

  const handleRemoveSubject = (code: string) => {
    setSubjects((prev) => prev.filter((p) => p.code !== code));
  };

  const handleSave = async () => {
    // Build payload per student: exam + per-subject theory/practical
    const payload = students.map((stu) => {
      const subjArr = subjects.map((sub) => {
        const marks = marksByStudent[stu.studentId]?.[sub.code] ?? { theory: 0, practical: 0 };
        return {
          name: sub.name,
          theory: marks.theory ?? 0,
          practical: marks.practical ?? 0,
          theoryCode: sub.theoryCode,
          practicalCode: sub.practicalCode,
          code: sub.code,
        };
      });
      return {
        schoolId: "SCHOOL_MOCK",
        studentId: stu.studentId,
        enrollmentId: stu.enrollmentId,
        examType,
        academicYear,
        term: Number(term),
        className,
        section,
        subjects: subjArr,
        publishedDate: new Date().toISOString(),
      };
    });

    try {
      await createResultsMock(payload);
      alert("Results saved (mock).");
    } catch (err) {
      console.error(err);
      alert("Failed to save results");
    }
  };

  const handleReset = () => {
    // reset marks to zeros
    const reset: Record<string, any> = {};
    students.forEach((stu) => {
      reset[stu.studentId] = {};
      subjectCodes.forEach((code) => (reset[stu.studentId][code] = { theory: 0, practical: 0 }));
    });
    setMarksByStudent(reset);
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumb + Title */}
      <div>
        <div className="text-sm text-gray-500 mb-2">
          Dashboard <span className="mx-2"><ChevronRight className="inline w-4 h-4" /></span> Results <span className="mx-2"><ChevronRight className="inline w-4 h-4" /></span> Add Result
        </div>
        <h1 className="text-2xl font-semibold">Add New Result</h1>
      </div>

      {/* Top form card */}
      <div className="bg-white rounded-2xl shadow p-4 grid grid-cols-1 md:grid-cols-5 gap-3 items-end">
        <div>
          <label className="block text-sm text-gray-700 mb-1">Academic Year</label>
          <select value={academicYear} onChange={(e) => setAcademicYear(e.target.value)} className="w-full border rounded px-3 py-2">
            {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-1">Exam Type</label>
          <select value={examType} onChange={(e) => setExamType(e.target.value)} className="w-full border rounded px-3 py-2">
            {EXAMS.map((x) => <option key={x} value={x}>{x}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-1">Class</label>
          <select value={className} onChange={(e) => setClassName(e.target.value)} className="w-full border rounded px-3 py-2">
            {CLASSES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-1">Section</label>
          <select value={section} onChange={(e) => setSection(e.target.value)} className="w-full border rounded px-3 py-2">
            {SECTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-1">Term</label>
          <select value={term} onChange={(e) => setTerm(e.target.value)} className="w-full border rounded px-3 py-2">
            {TERMS.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>

      {/* Subjects panel */}
      <SubjectsPanel subjects={subjects} onAdd={handleAddSubject} onRemove={handleRemoveSubject} />

      {/* Marks table */}
      <div className="bg-white rounded-2xl shadow p-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-medium">Marks Entry</h3>
          <div className="text-sm text-gray-500">{loadingStudents ? "Loading students..." : `${students.length} students found`}</div>
        </div>

        <MarksTable
          students={students}
          subjects={subjects}
          marks={marksByStudent}
          onMarksChange={handleMarksChange}
        />

        {/* actions */}
        <div className="mt-4 flex flex-col md:flex-row items-stretch md:items-center justify-end gap-3">
          <div className="flex gap-2 w-full md:w-auto">
            <Button variant="secondary" onClick={handleReset}>Reset</Button>
            <Button variant="secondary" onClick={() => window.history.back()}>Cancel</Button>
          </div>

          <div className="w-full md:w-auto">
            <Button variant="primary" onClick={handleSave}>Save Result</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
