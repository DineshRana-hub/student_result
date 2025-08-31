// src/dto/school.dto.ts
import { ISchoolSignupDto, ISchoolLoginDto } from '@/types/school';

export class SchoolSignupDto implements ISchoolSignupDto {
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
  documents?: { fileUrl: string; uploadedAt: Date }[];

  constructor(data: ISchoolSignupDto) {
    this.name = data.name;
    this.email = data.email;
    this.phoneNumber = data.phoneNumber;
    this.password = data.password;
    this.location = data.location;
    this.establishedYear = data.establishedYear;
    this.principal = data.principal;
    this.staffCount = data.staffCount;
    this.studentCount = data.studentCount;
    this.website = data.website;
    this.documents = data.documents;
  }
}

export class SchoolLoginDto implements ISchoolLoginDto {
  email: string;
  password: string;

  constructor(data: ISchoolLoginDto) {
    this.email = data.email;
    this.password = data.password;
  }
}
