 interface ISchoolSignupDto {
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
}
