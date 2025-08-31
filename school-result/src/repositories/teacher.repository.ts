import Teacher, { ITeacherDocument } from '@/models/teacher';
import { Types } from 'mongoose';

export const findTeacherById = async (id: string) => {
  return Teacher.findById(id);
};

export const findTeacherByEmailAndSchool = async (email: string, schoolId: string) => {
  return Teacher.findOne({ email, schoolId, isActive: true });
};

export const findAllTeachersBySchool = async (schoolId: string) => {
  return Teacher.find({ schoolId, isActive: true });
};

export const createTeacher = async (data: Partial<ITeacherDocument>) => {
  return Teacher.create(data);
};

export const updateTeacher = async (id: string, data: Partial<ITeacherDocument>) => {
  return Teacher.findByIdAndUpdate(id, data, { new: true });
};

export const deleteTeacher = async (id: string) => {
  return Teacher.findByIdAndUpdate(id, { isActive: false }, { new: true });
};
