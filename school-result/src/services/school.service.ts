import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import * as schoolRepo from '@/repositories/school.repository';
import { ISchoolSignupDto, ISchoolLoginDto } from '@/types/school';
import { ISchoolDocument } from '@/models/School';
import sendEmail from '@/lib/email'; //

// Load RSA keys
const privateKey = fs.readFileSync(path.join(process.cwd(), 'private.key'), 'utf8');
const publicKey  = fs.readFileSync(path.join(process.cwd(), 'public.key'), 'utf8');

const JWT_EXPIRES_IN = '1d';

// ✅ Signup school
const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString();

// Signup (store details + send OTP)
export const signupSchool = async (data: ISchoolSignupDto) => {
  const existing = await schoolRepo.findSchoolByEmail(data.email);
  if (existing) throw new Error('Email already registered');

  const otp = generateOtp();
  const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 min

  const school = await schoolRepo.createSchool({
    ...data,
    otp,
    otpExpiresAt,
    isOtpVerified: false,
  });

  // Send OTP email
  await sendEmail({
    to: data.email,
    subject: 'Verify your school account',
    text: `Your OTP is: ${otp}`,
  });

  return { message: 'OTP sent to email. Please verify.', schoolId: school._id };
};

// Verify OTP
export const verifySchoolOtp = async (email: string, otp: string) => {
  const school = await schoolRepo.findSchoolByEmail(email);
  if (!school) throw new Error('School not found');

  if (school.otp !== otp) throw new Error('Invalid OTP');
  if (!school.otpExpiresAt || school.otpExpiresAt < new Date()) {
    throw new Error('OTP expired');
  }

  const updated = await schoolRepo.updateSchool(school._id.toString(), {
    isOtpVerified: true,
    otp: undefined,
    otpExpiresAt: undefined,
  });

  return { message: 'OTP verified successfully', school: updated };
};



export const setSchoolPassword = async (email: string, password: string) => {
  const school = await schoolRepo.findSchoolByEmail(email);
  if (!school) throw new Error('School not found');
  if (!school.isOtpVerified) throw new Error('Please verify email first');
    if (school.password) {
    throw new Error('Password already set. Please use "Forgot Password" to reset.');
  }

  const hashed = await bcrypt.hash(password, 12);
  const updated = await schoolRepo.updateSchool(school._id.toString(), { password: hashed });

  return { message: 'Password set successfully', school: updated };
};
// ✅ Login school (JWT with RS256)
export const loginSchool = async (data: ISchoolLoginDto) => {
  const school = await schoolRepo.findSchoolByEmail(data.email);
  if (!school) throw new Error('Invalid email or password');
  if (!school.isVerified) throw new Error('Your School Account is not verified .');
    if (!school.isOtpVerified) throw new Error('Email not verified');
// Ensure password exists before comparing
  if (!school.password) {
    throw new Error('Password not set. Please complete registration.');
  }
  
  const isMatch = await bcrypt.compare(data.password, school.password);
  if (!isMatch) throw new Error('Invalid email or password');

  // 🔑 Issue JWT with RS256
  const token = jwt.sign(
    { id: school._id, role: 'school',school},
    privateKey,
    { algorithm: 'RS256', expiresIn: JWT_EXPIRES_IN }
  );

  return { token };
};

// ✅ Verify token (for middleware)
export const verifyToken = (token: string) => {
  return jwt.verify(token, publicKey, { algorithms: ['RS256'] });
};

// ✅ Other school operations
export const getAllSchools = async () => {
  return await schoolRepo.findAllSchools();
};

export const getSchoolById = async (id: string) => {
  return await schoolRepo.findSchoolById(id);
};

export const updateSchool = async (id: string, data: Partial<ISchoolSignupDto>) => {
  if (data.password) {
    data.password = await bcrypt.hash(data.password, 12);
  }
  return await schoolRepo.updateSchool(id, data);
};

export const softDeleteSchool = async (id: string) => {
  return await schoolRepo.softDeleteSchool(id);
};

export const hardDeleteSchool = async (id: string) => {
  return await schoolRepo.hardDeleteSchool(id);
};

export const uploadDocument = async (schoolId: string, fileUrl: string) => {
  if (!fileUrl) {
    throw new Error('File is required');
  }

  const school = await schoolRepo.addSchoolDocument(schoolId, fileUrl);

  if (!school) {
    throw new Error('School not found');
  }

  return school;
};
export const verifySchoolByAdmin = async (id: string): Promise<ISchoolDocument> => {
  const school = await schoolRepo.findSchoolById(id);
  if (!school) {
    throw new Error("School not found");
  }
  return school;
};

// services/school.service.ts

export const forgotPassword = async (email: string) => {
  const school = await schoolRepo.findSchoolByEmail(email);
  if (!school) throw new Error("School not found");

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 min

  await schoolRepo.updateSchool(school._id.toString(), {
    otp,
    otpExpiresAt,
  });

  await sendEmail({
    to: email,
    subject: "Reset Your Password",
    text: `Your password reset OTP is: ${otp}`,
  });

  return { message: "Password reset OTP sent to email" };
};


// services/school.service.ts

// services/school.service.ts

export const changePassword = async (schoolId: string, oldPassword: string, newPassword: string) => {
  const school = await schoolRepo.findSchoolById(schoolId);
  if (!school) throw new Error("School not found");

  if (!school.password) throw new Error("Password not set");

  const isMatch = await bcrypt.compare(oldPassword, school.password);
  if (!isMatch) throw new Error("Old password is incorrect");

  const hashed = await bcrypt.hash(newPassword, 12);
  const updated = await schoolRepo.updateSchool(school._id.toString(), { password: hashed });

  return { message: "Password changed successfully", school: updated };
};

