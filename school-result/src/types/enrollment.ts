export interface IEnrollment extends IBaseAudit {
  _id: string;
  schoolId: string;             // links enrollment to a school
  studentId: string;            // links enrollment to a student
  className: string;            // e.g., "Grade 1"
  academicYear: string;         // e.g., "2024/2025"
  section?: string;             // optional section (A, B, etc.)
  rollNo?: string;              // roll number in class
  enrollmentDate: Date;

  status?: "Active" | "Promoted" | "Transferred" | "Graduated" | "DroppedOut";
  promotedToClass?: string;
  promotedAt?: Date;
  previousSchool?: string;

  feeStatus?: "Paid" | "Pending" | "Exempted";
  scholarship?: string;

  isActive: boolean;            // still enrolled in this class
  isDeleted: boolean;           // soft delete flag
}

export interface IEnrollmentCreateDto {
  studentId: string;
  schoolId: string;
  className: string;
  academicYear: string;
  section?: string;
  rollNo?: string;
  enrollmentDate?: Date;

  status?: "Active" | "Promoted" | "Transferred" | "Graduated" | "DroppedOut";
  previousSchool?: string;
  feeStatus?: "Paid" | "Pending" | "Exempted";
  scholarship?: string;
}

export interface IEnrollmentUpdateDto {
  className?: string;
  academicYear?: string;
  section?: string;
  rollNo?: string;

  status?: "Active" | "Promoted" | "Transferred" | "Graduated" | "DroppedOut";
  promotedToClass?: string;
  promotedAt?: Date;
  previousSchool?: string;

  feeStatus?: "Paid" | "Pending" | "Exempted";
  scholarship?: string;

  isActive?: boolean;
}
