

export interface IStudent extends IBaseAudit {
  _id: string;

  // Relations
  schoolId: string;              // links to School
      // all enrollments (Grade/Class history)

  // Personal Info
  admissionNo?: string;          // unique student admission number
  name: string;
  dob: Date;
  gender: "Male" | "Female" | "Other";
  bloodGroup?: string;
  address?: string;
  photoUrl?: string;             // profile picture

  // Guardian / Parent Info
  guardianName: string;
  guardianRelation?: string;     // Father/Mother/Uncle
  guardianPhone?: string;
  guardianEmail?: string;
  guardianOccupation?: string;

  // Academic Info
  admissionDate: Date;
  currentClass?: string;         // e.g., "Grade 5"
  currentSection?: string;       // e.g., "A"
 
}


// DTOs

export interface IStudentCreateDto {
    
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
 

 
}

export interface IStudentUpdateDto {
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
}
