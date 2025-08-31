import * as enrollmentRepo from "@/repositories/enrollment.repository";
import { IEnrollmentCreateDto, IEnrollmentUpdateDto } from "@/types/enrollment";
import mongoose from "mongoose";

export const createEnrollment = async (data: IEnrollmentCreateDto) => {
  return enrollmentRepo.createEnrollment({
    ...data,
    schoolId: new mongoose.Types.ObjectId(data.schoolId),  // ✅ cast string to ObjectId
    studentId: new mongoose.Types.ObjectId(data.studentId), // ✅ cast string to ObjectId
    enrollmentDate: data.enrollmentDate || new Date(),
    isActive: true,
    isDeleted: false,
  });
};

export const updateEnrollment = async (id: string, data: IEnrollmentUpdateDto) => {
  return enrollmentRepo.updateEnrollment(id, data);
};

export const deleteEnrollment = async (id: string) => {
  return enrollmentRepo.deleteEnrollment(id);
};

export const getEnrollmentById = async (id: string) => {
  return enrollmentRepo.findEnrollmentById(id);
};

export const getEnrollmentsBySchool = async (schoolId: string) => {
  return enrollmentRepo.findAllEnrollmentsBySchool(schoolId);
};
