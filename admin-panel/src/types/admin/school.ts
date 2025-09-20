 interface ISchool {
  _id: string;
  name: string;
  email: string;
  phoneNumber?: string;
  location?: string;
  establishedYear?: string; // ISO date string
  website?: string;

  principal?: {
    name: string;
    email: string;
    phone?: string;
  };

  staffCount?: number;
  studentCount?: number;

  documents?: {
    fileUrl: string;
    uploadedAt: string; // ISO date string
    _id: string;
  }[];

  // Auth & status flags
  isOtpVerified: boolean;
  isVerified: boolean;
  isDeleted: boolean;

  otp?: string;
  otpExpiresAt?: string;

  // Derived status for frontend use
  status: "verified" | "pending" | "blocked";

  createdAt?: string;
  updatedAt?: string;
  __v?: number;
}



// src/types/school.d.ts
 interface ISchoolDetail {
  id: string;
  name: string;
  logoUrl?: string;
  email?: string;
  phone?: string;
  location?: string;
  establishedYear?: string;

  principal?: {
    name: string;
    email: string;
    phone?: string;
  };

  staffCount?: number;
  studentCount?: number;
  website?: string;
  documents?: {
    name: string;
    uploadedAt: string;
    url: string;
  }[];

  // 👇 include blocked
  status: 'pending' | 'otpVerified' | 'adminVerified' | 'blocked';

  createdAt: string;
  updatedAt: string;
}

