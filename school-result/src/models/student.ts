import mongoose, { Schema, Document ,Types} from "mongoose";

export interface IStudentDocument extends Document {
  schoolId: Types.ObjectId;  
  name: string;
  dob:Date;
  grade: string;
  address?: string;
  guardianName?: string;
  admissionDate: Date;
  isDeleted: boolean;
}

const StudentSchema = new Schema<IStudentDocument>(
  {
    schoolId: { type: Schema.Types.ObjectId, ref: "School", required: true },
    name: { type: String, required: true },
    dob: { type: Date, required: true },
    grade: { type: String, required: true },
    address: { type: String },
    guardianName: { type: String },
    admissionDate: { type: Date, default: Date.now },
    isDeleted: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.models.Student ||
  mongoose.model<IStudentDocument>("Student", StudentSchema);
