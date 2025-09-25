// services/resultService.ts
export interface IResultQuery {
  academicYear?: string;
  className?: string;
  section?: string;
  examType?: string;
  search?: string;
  page?: number;
  pageSize?: number;
}

import type { IStudentResult } from "@/components/results/ResultTable";

const MOCK_DATA: IStudentResult[] = [
  {
    studentId: "S-2025-0001",
    roll: "01",
    studentName: "Arya Shrestha",
    className: "Class 6",
    section: "A",
    academicYear: "2024/2025",
    examType: "Midterm",
    subjects: [
      { name: "Math", theory: 86, practical: 4, total: 90 },
      { name: "Science", theory: 78, practical: 5, total: 83 },
      { name: "English", theory: 88, practical: 0, total: 88 },
    ],
    totalMarks: 261,
    percentage: 87,
    grade: "A",
    status: "Pass",
  },
  {
    studentId: "S-2025-0002",
    roll: "02",
    studentName: "Ben Parker",
    className: "Class 6",
    section: "A",
    academicYear: "2024/2025",
    examType: "Midterm",
    subjects: [
      { name: "Math", theory: 62, practical: 0, total: 62 },
      { name: "Science", theory: 70, practical: 0, total: 70 },
      { name: "English", theory: 65, practical: 0, total: 65 },
    ],
    totalMarks: 197,
    percentage: 65.7,
    grade: "B",
    status: "Pass",
  },
];

export async function fetchResultsMock(q: IResultQuery) {
  // naive filter + paging
  const page = q.page || 1;
  const pageSize = q.pageSize || 10;

  let filtered = MOCK_DATA.filter((r) => {
    if (q.academicYear && r.academicYear !== q.academicYear) return false;
    if (q.className && r.className !== q.className) return false;
    if (q.section && r.section !== q.section) return false;
    if (q.examType && r.examType !== q.examType) return false;
    if (q.search) {
      const s = q.search.toLowerCase();
      if (!r.studentName.toLowerCase().includes(s) && !r.studentId.toLowerCase().includes(s)) return false;
    }
    return true;
  });

  const total = filtered.length;
  const items = filtered.slice((page - 1) * pageSize, page * pageSize);

  // simulate network
  await new Promise((res) => setTimeout(res, 300));
  return { items, total };
}
