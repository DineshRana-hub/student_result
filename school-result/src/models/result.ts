import mongoose, { Schema, Document, Types } from "mongoose";

export interface ISubject {
  name: string;
  theory?: {
    code: string;
    marks: number;
  };
  practical?: {
    code: string;
    marks: number;
  };
  total?: number;
  grade?: string;
  remarks?: string;
}

export interface IBaseAudit {
  createdBy: Types.ObjectId;   // userId of creator
  createdAt: Date;
  updatedBy?: Types.ObjectId;  // userId of last updater
  updatedAt?: Date;
  deletedBy?: Types.ObjectId;  // userId of who soft deleted
  deletedAt?: Date;
}

export interface IResultDocument extends Document, IBaseAudit {
  schoolId: Types.ObjectId;
  studentId: Types.ObjectId;
  enrollmentId: Types.ObjectId;
  examType: string;
  academicYear: string;
  term?: number;
  subjects: ISubject[];
  totalMarks?: number;
  percentage?: number;
  overallGrade?: string;
  remarks?: string;
  rankInClass?: number;
  publishedDate: Date;
  isDeleted: boolean;
}

// Helper: Grade Calculation
function getGradeAndRemark(percentage: number) {
  if (percentage >= 90) return { grade: "A+", remark: "Excellent" };
  if (percentage >= 80) return { grade: "A", remark: "Very Good" };
  if (percentage >= 70) return { grade: "B+", remark: "Good" };
  if (percentage >= 60) return { grade: "B", remark: "Above Average" };
  if (percentage >= 50) return { grade: "C+", remark: "Average" };
  if (percentage >= 40) return { grade: "C", remark: "Below Average" };
  if (percentage >= 33) return { grade: "D+", remark: "Pass" };
  if (percentage >= 20) return { grade: "D", remark: "Fail" };
  return { grade: "E", remark: "Fail" };
}

const SubjectSchema = new Schema<ISubject>({
  name: { type: String, required: true },
  theory: {
    code: { type: String },
    marks: { type: Number, default: 0 },
  },
  practical: {
    code: { type: String },
    marks: { type: Number, default: 0 },
  },
  total: { type: Number, default: 0 },
  grade: { type: String },
  remarks: { type: String },
});

const ResultSchema = new Schema<IResultDocument>(
  {
    schoolId: { type: Schema.Types.ObjectId, ref: "School", required: true },
    studentId: { type: Schema.Types.ObjectId, ref: "Student", required: true },
    enrollmentId: { type: Schema.Types.ObjectId, ref: "Enrollment", required: true },

    examType: { type: String, required: true },
    academicYear: { type: String, required: true },
    term: { type: Number },

    subjects: { type: [SubjectSchema], required: true },

    totalMarks: { type: Number },
    percentage: { type: Number },
    overallGrade: { type: String },
    remarks: { type: String },
    rankInClass: { type: Number },

    publishedDate: { type: Date, default: Date.now },
    isDeleted: { type: Boolean, default: false },

    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
    updatedBy: { type: Schema.Types.ObjectId, ref: "User" },
    deletedBy: { type: Schema.Types.ObjectId, ref: "User" },
    deletedAt: { type: Date },
  },
  { timestamps: true }
);

// Pre-save Hook: Auto-calc totals, grades & remarks
ResultSchema.pre("save", function (next) {
  const result = this as IResultDocument;

  if (result.subjects && result.subjects.length > 0) {
    // Calculate subject totals, grade, remarks
    result.subjects.forEach(s => {
      const theoryMarks = s.theory?.marks || 0;
      const practicalMarks = s.practical?.marks || 0;
      s.total = theoryMarks + practicalMarks;

      // assume max 100 per subject
      const percentage = (s.total / 100) * 100;
      const { grade, remark } = getGradeAndRemark(percentage);

      s.grade = grade;
      s.remarks = remark;
    });

    // Total & percentage
    result.totalMarks = result.subjects.reduce((sum, s) => sum + (s.total || 0), 0);
    const maxMarks = result.subjects.length * 100;
    result.percentage = maxMarks > 0 ? (result.totalMarks / maxMarks) * 100 : 0;

    // Overall grade & remark
    const { grade, remark } = getGradeAndRemark(result.percentage || 0);
    result.overallGrade = grade;
    result.remarks = remark;
  }

  next();
});

export default mongoose.models.Result ||
  mongoose.model<IResultDocument>("Result", ResultSchema);
