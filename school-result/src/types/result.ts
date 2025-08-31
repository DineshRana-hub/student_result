export interface IResult extends IBaseAudit {
  _id: string;

 
  schoolId: string;         
  studentId: string;        
  enrollmentId: string;     

 
  examType: string;        
  academicYear: string;
  term?: number;            

  // Subjects & Marks
  subjects: {
    name: string;
    code: string;           
    theory: number;
    practical: number;
    total: number;          // calculated (theory + practical)
    grade?: string;         // e.g., "A", "B+", "C"
    remarks?: string;       // teacher comments per subject
  }[];

  // Aggregated Info
  totalMarks?: number;      // sum of all totals
  percentage?: number;      // totalMarks / maxMarks * 100
  overallGrade?: string;    // final grade
  remarks?: string;         // overall teacher/principal remark
  rankInClass?: number;     // optional: rank in the class/section

  publishedDate: Date;
  isDeleted: boolean;       
}

export interface IResultCreateDto {
  schoolId: string;
  studentId: string;
  enrollmentId: string;
  examType: string;
  academicYear: string;
  term?: number;

  subjects: {
    name: string;
    code:string;
    theory: number;
    practical: number;
  }[];
}

export interface IResultUpdateDto {
  examType?: string;
  term?: number;
  subjects?: {
    code:string;
    name: string;
    theory: number;
    practical: number;
  }[];

  remarks?: string;
}
