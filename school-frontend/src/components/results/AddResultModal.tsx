"use client";

import React, { useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { IStudentResult, ISubjectMark } from "./ResultTable";
import { v4 as uuidv4 } from "uuid";

/**
 * Minimal Add Result modal: collects student + dynamic subject list.
 * On save, returns IStudentResult to parent (mock).
 */

export default function AddResultModal({
  isOpen = false,
  onClose,
  onSave,
}: {
  isOpen?: boolean;
  onClose: () => void;
  onSave: (result: IStudentResult) => void;
}) {
  const [studentName, setStudentName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [roll, setRoll] = useState("");
  const [examType, setExamType] = useState("Midterm");
  const [className, setClassName] = useState("Class 6");
  const [section, setSection] = useState("A");
  const [academicYear, setAcademicYear] = useState("2024/2025");

  const [subjects, setSubjects] = useState<ISubjectMark[]>([
    { name: "Math", theory: 0, practical: 0 },
  ]);

  if (!isOpen) return null;

  const addSubject = () => setSubjects((s) => [...s, { name: "", theory: 0, practical: 0 }]);
  const updateSubject = (idx: number, patch: Partial<ISubjectMark>) =>
    setSubjects((s) => s.map((sub, i) => (i === idx ? { ...sub, ...patch } : sub)));

  const removeSubject = (idx: number) => setSubjects((s) => s.filter((_, i) => i !== idx));

  const handleSave = () => {
    // compute totals
    const subs = subjects.map((s) => {
      const total = (s.theory || 0) + (s.practical || 0);
      return { ...s, total };
    });
    const totalMarks = subs.reduce((a, b) => a + (b.total || 0), 0);
    const maxMarks = subs.length * 100;
    const percentage = maxMarks > 0 ? (totalMarks / maxMarks) * 100 : 0;

    const grade =
      percentage >= 90 ? "A+" :
      percentage >= 80 ? "A" :
      percentage >= 70 ? "B+" :
      percentage >= 60 ? "B" :
      percentage >= 50 ? "C+" :
      percentage >= 40 ? "C" :
      percentage >= 33 ? "D+" : "F";

    const result: IStudentResult = {
      studentId: studentId || uuidv4(),
      roll: roll || "-",
      studentName: studentName || "Unknown",
      totalMarks,
      percentage,
      grade,
      status: percentage >= 33 ? "Pass" : "Fail",
      subjects: subs,
      academicYear,
      className,
      section,
      examType,
    };

    onSave(result);
    // reset
    setStudentName("");
    setStudentId("");
    setRoll("");
    setSubjects([{ name: "Math", theory: 0, practical: 0 }]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Add Result</h3>
          <button onClick={onClose} className="text-gray-600">✕</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
          <Input id="studentName" label="Student name" value={studentName} onChange={setStudentName} />
          <Input id="studentId" label="Student ID" value={studentId} onChange={setStudentId} />
          <Input id="roll" label="Roll No" value={roll} onChange={setRoll} />
          <Input id="className" label="Class" value={className} onChange={setClassName} />
          <Input id="section" label="Section" value={section} onChange={setSection} />
          <Input id="academicYear" label="Academic Year" value={academicYear} onChange={setAcademicYear} />
        </div>

        <div>
          <h4 className="font-medium mb-2">Subjects</h4>
          <div className="space-y-2">
            {subjects.map((s, i) => (
              <div key={i} className="grid grid-cols-12 gap-2 items-center">
                <input
                  className="col-span-5 border rounded px-2 py-1"
                  placeholder="Subject name"
                  value={s.name}
                  onChange={(e) => updateSubject(i, { name: e.target.value })}
                />
                <input
                  className="col-span-2 border rounded px-2 py-1"
                  type="number"
                  placeholder="Theory"
                  value={String(s.theory ?? "")}
                  onChange={(e) => updateSubject(i, { theory: Number(e.target.value) })}
                />
                <input
                  className="col-span-2 border rounded px-2 py-1"
                  type="number"
                  placeholder="Practical"
                  value={String(s.practical ?? "")}
                  onChange={(e) => updateSubject(i, { practical: Number(e.target.value) })}
                />
                <div className="col-span-2 text-sm">Total: {(s.theory || 0) + (s.practical || 0)}</div>
                <div className="col-span-1">
                  <button onClick={() => removeSubject(i)} className="text-red-600">Remove</button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 flex gap-2">
            <button onClick={addSubject} className="px-3 py-1 rounded bg-gray-100">+ Add subject</button>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={handleSave}>Save Result</Button>
        </div>
      </div>
    </div>
  );
}
