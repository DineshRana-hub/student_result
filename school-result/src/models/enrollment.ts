// src/models/Enrollment.ts
import mongoose, { Schema, Document, Types } from "mongoose";

export interface IEnrollmentDocument extends Document {
  schoolId: Types.ObjectId;
  studentId: Types.ObjectId;
  className: string;
  academicYear: string;
  section?: string;
  rollNo?: string;
  enrollmentDate: Date;

  status?: "Active" | "Promoted" | "Transferred" | "Graduated" | "DroppedOut";
  promotedToClass?: string;
  promotedAt?: Date;
  previousSchool?: string;

  feeStatus?: "Paid" | "Pending" | "Exempted";
  scholarship?: string;

  isActive: boolean;
  isDeleted: boolean;

  createdAt?: Date;
  updatedAt?: Date;
  createdBy?: string;
  updatedBy?: string;
  deletedBy?: string;
}

const EnrollmentSchema = new Schema<IEnrollmentDocument>(
  {
    schoolId: { type: Schema.Types.ObjectId, ref: "School", required: true },
    studentId: { type: Schema.Types.ObjectId, ref: "Student", required: true },
    className: { type: String, required: true },
    academicYear: { type: String, required: true },
    section: { type: String },
    rollNo: { type: String },
    enrollmentDate: { type: Date, default: Date.now },

    status: {
      type: String,
      enum: ["Active", "Promoted", "Transferred", "Graduated", "DroppedOut"],
      default: "Active",
    },
    promotedToClass: { type: String },
    promotedAt: { type: Date },
    previousSchool: { type: String },

    feeStatus: {
      type: String,
      enum: ["Paid", "Pending", "Exempted"],
      default: "Pending",
    },
    scholarship: { type: String },

    isActive: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },

    createdBy: { type: String },
    updatedBy: { type: String },
    deletedBy: { type: String },
  },
  { timestamps: true }
);

// Prevent duplicate enrollment per student + academicYear
EnrollmentSchema.index({ studentId: 1, academicYear: 1 }, { unique: true });

export default mongoose.models.Enrollment ||
  mongoose.model<IEnrollmentDocument>("Enrollment", EnrollmentSchema);
