// src/models/School.ts
import mongoose, { Schema, Document, Types } from 'mongoose';

export interface ISchoolDocument extends Document {
   _id: String; 
  name: string;
  email: string;
  password?: string;
  phoneNumber?: string;
  location?: string;
  establishedYear?: Date;
  principal?: {
    name: string;
    email: string;
    phone?: string;
  };
  staffCount?: number;
  studentCount?: number;
  website?: string;
  documents: {
    fileUrl: string;
    uploadedAt: Date;
  }[];
  otp?: string;             // new
  otpExpiresAt?: Date;      // new
  isOtpVerified: boolean;   //
  isDeleted: boolean;
  isVerified: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const SchoolSchema = new Schema<ISchoolDocument>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String },
    phoneNumber: { type: String },
    location: { type: String },
    establishedYear: { type: Date },
    principal: {
      name: { type: String },
      email: { type: String },
      phone: { type: String },
    },
    staffCount: { type: Number, default: 0 },
    studentCount: { type: Number, default: 0 },
    website: { type: String },
    documents: [
      {
        fileUrl: { type: String, required: true },
        uploadedAt: { type: Date, default: Date.now },
      },
    ],
    otp: { type: String },
    otpExpiresAt: { type: Date },
    isOtpVerified: { type: Boolean, default: false },
    isDeleted: { type: Boolean, default: false },
    isVerified: { type: Boolean, default: false }, // marked by admin
  },
  { timestamps: true }
);

export default mongoose.models.School ||
  mongoose.model<ISchoolDocument>('School', SchoolSchema);
