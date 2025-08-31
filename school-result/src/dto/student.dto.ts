import { IStudentCreateDto, IStudentUpdateDto } from "@/types/student";

export class StudentCreateDto implements IStudentCreateDto {
 
  admissionNo?: string;
  name: string;
  dob: Date;
  gender: "Male" | "Female" | "Other";
  address?: string;
  photoUrl?: string;

  guardianName: string;
  guardianRelation?: string;
  guardianPhone?: string;
  guardianEmail?: string;
  guardianOccupation?: string;

  admissionDate: Date;
  currentClass?: string;
  currentSection?: string;

  constructor(data: IStudentCreateDto) {
 
    this.admissionNo = data.admissionNo;
    this.name = data.name;
    this.dob = data.dob;
    this.gender = data.gender;
    this.address = data.address;
    this.photoUrl = data.photoUrl;

    this.guardianName = data.guardianName;
    this.guardianRelation = data.guardianRelation;
    this.guardianPhone = data.guardianPhone;
    this.guardianEmail = data.guardianEmail;
    this.guardianOccupation = data.guardianOccupation;

    this.admissionDate = data.admissionDate;
    this.currentClass = data.currentClass;
    this.currentSection = data.currentSection;
  }
}

export class StudentUpdateDto implements IStudentUpdateDto {
  admissionNo?: string;
  name?: string;
  dob?: Date;
  gender?: "Male" | "Female" | "Other";
  address?: string;
  photoUrl?: string;

  guardianName?: string;
  guardianRelation?: string;
  guardianPhone?: string;
  guardianEmail?: string;
  guardianOccupation?: string;

  currentClass?: string;
  currentSection?: string;
  isDeleted?: boolean;

  constructor(data: IStudentUpdateDto) {
    this.admissionNo = data.admissionNo;
    this.name = data.name;
    this.dob = data.dob;
    this.gender = data.gender;
    this.address = data.address;
    this.photoUrl = data.photoUrl;

    this.guardianName = data.guardianName;
    this.guardianRelation = data.guardianRelation;
    this.guardianPhone = data.guardianPhone;
    this.guardianEmail = data.guardianEmail;
    this.guardianOccupation = data.guardianOccupation;

    this.currentClass = data.currentClass;
    this.currentSection = data.currentSection;
    this.isDeleted = data.isDeleted;
  }
}
