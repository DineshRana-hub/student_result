// src/dto/enrollment.dto.ts
import { IEnrollmentCreateDto, IEnrollmentUpdateDto } from "@/types/enrollment";

export class EnrollmentCreateDto implements IEnrollmentCreateDto {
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

  constructor(data: IEnrollmentCreateDto) {
    this.studentId = data.studentId;
    this.schoolId = data.schoolId;
    this.className = data.className;
    this.academicYear = data.academicYear;
    this.section = data.section;
    this.rollNo = data.rollNo;
    this.enrollmentDate = data.enrollmentDate ?? new Date();

    this.status = data.status ?? "Active";
    this.previousSchool = data.previousSchool;
    this.feeStatus = data.feeStatus ?? "Pending";
    this.scholarship = data.scholarship;
  }
}

export class EnrollmentUpdateDto implements IEnrollmentUpdateDto {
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

  constructor(data: IEnrollmentUpdateDto) {
    this.className = data.className;
    this.academicYear = data.academicYear;
    this.section = data.section;
    this.rollNo = data.rollNo;

    this.status = data.status;
    this.promotedToClass = data.promotedToClass;
    this.promotedAt = data.promotedAt;
    this.previousSchool = data.previousSchool;

    this.feeStatus = data.feeStatus;
    this.scholarship = data.scholarship;
    this.isActive = data.isActive;
  }
}
