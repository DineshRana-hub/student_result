// services/studentService.ts
export interface IStudentRow {
  studentId: string;
  roll: string;
  studentName: string;
  enrollmentId: string;
}

export async function fetchStudentsByClassMock(className: string, section: string): Promise<IStudentRow[]> {
  // simulate network
  await new Promise((r) => setTimeout(r, 250));

  // sample students - in real app you'd fetch from API with class/section
  const MOCK: IStudentRow[] = [
    { studentId: "S-2025-0001", roll: "1", studentName: "Arya Shrestha", enrollmentId: "ENR-2020-001" },
    { studentId: "S-2025-0002", roll: "2", studentName: "Ben Parker", enrollmentId: "ENR-2020-002" },
    { studentId: "S-2025-0003", roll: "3", studentName: "Carla Gomez", enrollmentId: "ENR-2020-003" },
    // ... add more if needed
  ];

  return MOCK;
}
