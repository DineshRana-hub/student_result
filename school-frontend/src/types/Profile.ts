
 interface IEnrollmentHistory {
  enrollmentId: string;
  academicYear: string;   // e.g., "2024-2025"
  className: string;      // e.g., "Class 6"
  section: string;        // e.g., "A"
  admissionDate: string;  // ISO date
  status?: "Active" | "Promoted" | "Graduated" | "Transferred" | "Dropped Out";
  feeStatus?: "Paid" | "Pending" | "Exempted";
  scholarship?: string;
}

 interface IStudentProfile {
  _id: string;
  photoUrl?: string;
  firstName: string;
  lastName?: string;
  studentId: string;
  dob?: string; // ISO date
  gender?: Gender;
  className?: string;
  section?: string;
  guardianName?: string;
  contactNumber?: string;
  admissionDate?: string;
  enrollmentId?: string;
  academicYear?: string;
  schoolId?: string;
  enrollments: IEnrollmentHistory[];
  results?: IExamRecord[];
}


 type Gender = "male" | "female" | "other";
 interface IExamRecord {
  examType: string;
  academicYear: string;
  subjects: { name: string; mark: number }[];
  total?: number;
  grade?: string;
  remarks?: string;
  date?: string;
}

 interface ITeacherProfile {
  _id: string;
  photoUrl?: string;
  name: string;
  teacherId: string;
  subjectSpecialization?: string;
  assignedClasses?: string[]; // ["Class 6A", "Class 7B"]
  email?: string;
  phone?: string;
}
