// src/types/teacher.d.ts
import { Types } from "mongoose";


export interface ITeacher extends IBaseAudit {
  _id?: string;
  schoolId:  string;              // teacher belongs to a school
  name: string;
  email: string;
  phone?: number;
  gender?: string;
  dob?: Date;
  address?: string;
  password?:string;
  qualification?: string;        // e.g., M.Sc, B.Ed
  experienceYears?: number;      // teaching experience
  subjects: string[];            // subjects taught ["Math", "Physics"]

  joinedDate: Date;
  isActive: boolean;             // currently employed

  designation?: string;          // e.g., "Senior Teacher", "HOD"
  salary?: number;               // optional payroll info
  emergencyContact?: {
    name: string;
    relation: string;
    phone: string;
  };
}

export interface ITeacherCreateDto {
  schoolId:  string;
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
}

export interface ITeacherUpdateDto {
  name?: string;
  email?: string;
  phone?: number;
  gender?: string;
  dob?: Date;
  address?: string;
  qualification?: string;
  experienceYears?: number;
  subjects?: string[];
  joinedDate?: Date;
  designation?: string;
  salary?: number;
  emergencyContact?: {
    name: string;
    relation: string;
    phone: string;
  };
  isActive?: boolean;
}


export interface ITeacherLoginDto {
  email: string;
  password: string;
  schoolId: string;              // teachers are scoped by school
}

/**
 * Password Reset DTO
 */
export interface ITeacherResetPasswordDto {
  oldPassword: string;
  newPassword: string;
}
