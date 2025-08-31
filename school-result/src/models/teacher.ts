// src/models/Teacher.ts
import mongoose, { Schema, Document, Types } from 'mongoose';

export interface ITeacherDocument extends Document {
  schoolId: string;
  name: string;
  email: string;
  phone?: number;
  gender?: string;
  password?:string;
  dob?: Date;
  address?: string;
  qualification?: string;
  experienceYears?: number;
  subjects: string[];
  joinedDate: Date;
  designation?: string;
  salary?: number;
  emergencyContact?: {
    name: string;
    relation: string;
    phone: string;
  };
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
  createdBy?: string;
  updatedBy?: string;
  deletedBy?: string;
}

const TeacherSchema = new Schema<ITeacherDocument>(
  {
    schoolId: { type: String, ref: 'School', required: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String },
    gender: { type: String, enum: ['Male', 'Female', 'Other'] },
    dob: { type: Date },
    password: { type: String},
    address: { type: String },
    qualification: { type: String },
    experienceYears: { type: Number },
    subjects: { type: [String], required: true },
    joinedDate: { type: Date, required: true },
    designation: { type: String },
    salary: { type: Number },
    emergencyContact: {
      name: { type: String },
      relation: { type: String },
      phone: { type: String },
    },
    isActive: { type: Boolean, default: true },
    createdBy: { type: String },
    updatedBy: { type: String },
    deletedBy: { type: String },
  },
  { timestamps: true }
);

export default mongoose.models.Teacher ||
  mongoose.model<ITeacherDocument>('Teacher', TeacherSchema);
