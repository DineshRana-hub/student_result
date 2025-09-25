// src/dtos/result.dto.ts
import { IResultCreateDto, IResultUpdateDto } from "@/types/result";

export class ResultCreateDto implements IResultCreateDto {
  schoolId: string;
  studentId: string;
  enrollmentId: string;
  examType: string;
  academicYear: string;
  term?: number;

  subjects: {
    name: string;
    theory?: {
      code: string;
      marks: number;
    };
    practical?: {
      code: string;
      marks: number;
    };
  }[];

  constructor(data: IResultCreateDto) {
    this.schoolId = data.schoolId;
    this.studentId = data.studentId;
    this.enrollmentId = data.enrollmentId;
    this.examType = data.examType;
    this.academicYear = data.academicYear;
    this.term = data.term;

    this.subjects = data.subjects.map(s => ({
      name: s.name,
      theory: s.theory
        ? { code: s.theory.code, marks: s.theory.marks }
        : undefined,
      practical: s.practical
        ? { code: s.practical.code, marks: s.practical.marks }
        : undefined,
    }));
  }
}

export class ResultUpdateDto implements IResultUpdateDto {
  examType?: string;
  term?: number;
  subjects?: {
    name: string;
    theory?: {
      code: string;
      marks: number;
    };
    practical?: {
      code: string;
      marks: number;
    };
  }[];
  remarks?: string;

  constructor(data: IResultUpdateDto) {
    this.examType = data.examType;
    this.term = data.term;
    this.subjects = data.subjects
      ? data.subjects.map(s => ({
          name: s.name,
          theory: s.theory
            ? { code: s.theory.code, marks: s.theory.marks }
            : undefined,
          practical: s.practical
            ? { code: s.practical.code, marks: s.practical.marks }
            : undefined,
        }))
      : undefined;
    this.remarks = data.remarks;
  }
}
