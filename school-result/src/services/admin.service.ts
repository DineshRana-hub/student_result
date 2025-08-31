import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import * as adminRepo from '@/repositories/admin.repository';
import * as schoolRepo from '@/repositories/school.repository';
import { IAdminLoginDto, IAdmin } from '@/types/admin';

// Load RSA keys
const privateKey = fs.readFileSync(path.join(process.cwd(), 'private.key'), 'utf8');
const publicKey  = fs.readFileSync(path.join(process.cwd(), 'public.key'), 'utf8');

const JWT_EXPIRES_IN = '1d';

export const signupAdmin = async (data: IAdmin) => {
  const existing = await adminRepo.findAdminByEmail(data.email);
  if (existing) throw new Error('Email already registered');

  const hashedPassword = await bcrypt.hash(data.password, 12);
  const admin = await adminRepo.createAdmin({ ...data, password: hashedPassword });
  return admin;
};

export const loginAdmin = async (data: IAdminLoginDto) => {
  const admin = await adminRepo.findAdminByEmail(data.email);
  if (!admin) throw new Error('Invalid email or password');

  const isMatch = await bcrypt.compare(data.password, admin.password);
  if (!isMatch) throw new Error('Invalid email or password');
const role= "admin";
  const token = jwt.sign(
    { id: admin._id, role: 'admin',admin },
    privateKey,
    { algorithm: 'RS256', expiresIn: JWT_EXPIRES_IN }
  );
  return { token, role };
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, publicKey, { algorithms: ['RS256'] });
};

// Admin-only operations
export const verifySchoolByAdmin = async (schoolId: string) => {
  const school = await schoolRepo.verifySchool(schoolId);
  if (!school) throw new Error('School not found');
  return school;
};
