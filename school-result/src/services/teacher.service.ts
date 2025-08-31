import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import fs from 'fs';
import path from 'path';
import * as teacherRepo from '@/repositories/teacher.repository';
import * as schoolRepo from '@/repositories/school.repository';
import { ITeacherCreateDto, ITeacherUpdateDto, ITeacherLoginDto } from '@/types/teacher';

// Load RSA keys
const privateKey = fs.readFileSync(path.join(process.cwd(), 'private.key'), 'utf8');
const publicKey  = fs.readFileSync(path.join(process.cwd(), 'public.key'), 'utf8');

const JWT_EXPIRES_IN = '1d';

// CREATE teacher
export const createTeacher = async (data: ITeacherCreateDto) => {
  const school = await schoolRepo.findSchoolById(data.schoolId);
  if (!school || school.isDeleted || !school.isVerified) {
    throw new Error('Invalid school');
  }

  const hashedPassword = data.password
    ? await bcrypt.hash(data.password, 12)
    : await bcrypt.hash('default123', 12); // fallback password

  return teacherRepo.createTeacher({ ...data, password: hashedPassword, isActive: true });
};

// UPDATE teacher
export const updateTeacher = async (id: string, data: ITeacherUpdateDto) => {
  return teacherRepo.updateTeacher(id, data);
};

// DELETE teacher
export const deleteTeacher = async (id: string) => {
  return teacherRepo.deleteTeacher(id);
};

// GET teacher(s)
export const getTeacherById = async (id: string) => teacherRepo.findTeacherById(id);
export const getTeachersBySchool = async (schoolId: string) => teacherRepo.findAllTeachersBySchool(schoolId);

// LOGIN teacher
export const loginTeacher = async (data: ITeacherLoginDto) => {
  const teacher = await teacherRepo.findTeacherByEmailAndSchool(data.email, data.schoolId);
  if (!teacher) throw new Error('Invalid credentials');

  const isMatch = await bcrypt.compare(data.password, teacher.password);
  if (!isMatch) throw new Error('Invalid credentials');

  const token = jwt.sign(
    { teacherId: teacher._id, schoolId: teacher.schoolId, role: 'teacher' },
    privateKey,
    { algorithm: 'RS256', expiresIn: JWT_EXPIRES_IN }
  );

  return { token, teacher };
};

// VERIFY token
export const verifyTeacherToken = (token: string) => {
  return jwt.verify(token, publicKey, { algorithms: ['RS256'] });
};
