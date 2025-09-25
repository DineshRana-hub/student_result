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
