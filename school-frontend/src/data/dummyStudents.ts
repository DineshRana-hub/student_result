
import { v4 as uuid } from "uuid";

 interface IStudent {
  _id: string;
  photoUrl?: string;
  firstName: string;
  lastName?: string;
  studentId: string; // e.g. "S-2025-0001"
  className: string; // "Class 1" .. "Class 12"
  section?: string; // "A" | "B"
  guardianName?: string;
  contactNumber?: string;
  enrollmentDate?: string; // ISO
  status: "active" | "inactive";
}


const names = [
  ["John", "Doe"],
  ["Jane", "Smith"],
  ["Alex", "Johnson"],
  ["Priya", "Sharma"],
  ["Sita", "Koirala"],
  ["Hari", "Thapa"],
  ["Mina", "Gurung"],
  ["Ramesh", "Adhikari"],
];

export const dummyStudents: IStudent[] = new Array(42).fill(0).map((_, i) => {
  const n = names[i % names.length];
  const classNum = (i % 12) + 1;
  const section = ["A", "B", "C"][i % 3];
  const status = i % 7 === 0 ? "inactive" : "active";

  return {
    _id: uuid(),
    photoUrl: `https://i.pravatar.cc/80?img=${(i % 70) + 1}`,
    firstName: n[0],
    lastName: n[1],
    studentId: `S-${2025}-${String(1000 + i)}`,
    className: `Class ${classNum}`,
    section,
    guardianName: `${n[1]} Sr.`,
    contactNumber: `+977-98${100000 + i}`,
    enrollmentDate: new Date(Date.now() - i * 86400000 * 30).toISOString(),
    status,
  } as IStudent;
});
