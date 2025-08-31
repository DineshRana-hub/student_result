// src/dtos/result.dto.ts
import { IResultCreateDto, IResultUpdateDto } from "@/types/result";

export class ResultCreateDto implements IResultCreateDto {
  schoolId: string;
  studentId: string;
  enrollmentId: string;
  examType: string;
  academicYear: string;
  term?: number;

  subjects: { name: string; code:string; theory: number; practical: number }[];

  constructor(data: IResultCreateDto) {
    this.schoolId = data.schoolId;
    this.studentId = data.studentId;
    this.enrollmentId = data.enrollmentId;
    this.examType = data.examType;
    this.academicYear = data.academicYear;
    this.term = data.term;

    this.subjects = data.subjects.map(s => ({
      name: s.name,
      code: s.code, 
      theory: s.theory,
      practical: s.practical,
    }));
  }
}

export class ResultUpdateDto implements IResultUpdateDto {
  examType?: string;
  term?: number;
  subjects?: { name: string; code:string; theory: number; practical: number }[];
  remarks?: string;

  constructor(data: IResultUpdateDto) {
    this.examType = data.examType;
    this.term = data.term;
    this.subjects = data.subjects;
    this.remarks = data.remarks;
  }
}
