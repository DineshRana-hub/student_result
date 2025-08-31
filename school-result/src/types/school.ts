// src/types/school.d.ts

export interface ISchool {
  _id?: string;
  name: string;
  email: string;
  password?: string;          // Hashed password, set after OTP verification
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

  documents?: {
    fileUrl: string;
    uploadedAt: Date;
  }[];

  otp?: string;              // OTP value
  otpExpiresAt?: Date;       // OTP expiration timestamp
  isOtpVerified?: boolean;   // Email verified through OTP
  isVerified?: boolean;      // Verified by admin
  isDeleted?: boolean;

  createdAt?: Date;
  updatedAt?: Date;
}

// For login after setting password
export interface ISchoolLoginDto {
  email: string;
  password: string;
}

// Signup (no password, only details + OTP)
export interface ISchoolSignupDto extends Omit<
  ISchool,
  '_id'  | 'otp' | 'otpExpiresAt' | 'isOtpVerified' | 'isVerified' | 'isDeleted' | 'createdAt' | 'updatedAt'
> {}
