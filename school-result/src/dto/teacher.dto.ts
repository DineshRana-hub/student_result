// src/dto/teacher.dto.ts
import { Types } from 'mongoose';
import { ITeacherCreateDto, ITeacherUpdateDto } from '@/types/teacher';

export class TeacherCreateDto implements ITeacherCreateDto {
  schoolId:  string;
  name: string;
  email: string;
  phone?: number;
  password?: string;
  gender?: string;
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

  constructor(data: ITeacherCreateDto) {
    this.schoolId = data.schoolId;
    this.name = data.name;
    this.email = data.email;
    this.phone = data.phone;
    this.password= data.password;
    this.gender = data.gender;
    this.dob = data.dob;
    this.address = data.address;
    this.qualification = data.qualification;
    this.experienceYears = data.experienceYears;
    this.subjects = data.subjects;
    this.joinedDate = data.joinedDate;
    this.designation = data.designation;
    this.salary = data.salary;
    this.emergencyContact = data.emergencyContact;
  }
}

export class TeacherUpdateDto implements ITeacherUpdateDto {
  name?: string;
  email?: string;
  phone?: number;
  gender?: string;
  dob?: Date;
  password?: String;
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

  constructor(data: ITeacherUpdateDto) {
    Object.assign(this, data);
  }
}
