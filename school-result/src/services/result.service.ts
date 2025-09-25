import * as resultRepo from "@/repositories/result.repository";
import { IResultCreateDto, IResultUpdateDto } from "@/types/result";
import mongoose from "mongoose";
export const createResult = async (data: IResultCreateDto , userId: string) => {
  const schoolId = new mongoose.Types.ObjectId(data.schoolId);
  const studentId = new mongoose.Types.ObjectId(data.studentId);
  const enrollmentId = new mongoose.Types.ObjectId(data.enrollmentId);

   const subjects = data.subjects.map(s => {
    const theoryMarks = s.theory?.marks || 0;
    const practicalMarks = s.practical?.marks || 0;

    return {
      name: s.name,
      theory: s.theory
        ? { code: s.theory.code, marks: s.theory.marks }
        : undefined,
      practical: s.practical
        ? { code: s.practical.code, marks: s.practical.marks }
        : undefined,
      total: theoryMarks + practicalMarks, // ✅ auto calculated
    };
  });

  return resultRepo.createResult({
    ...data,
    schoolId,
    studentId,
    enrollmentId,
    subjects,
    publishedDate: new Date(),
    isDeleted: false,
    createdBy: new mongoose.Types.ObjectId(userId),
    createdAt: new Date(),
  });
};

// --- UPDATE ---
export const updateResult = async (
  id: string,
  data: IResultUpdateDto,
  userId: string
) => {
  let updateData: any = { ...data };

  if (data.subjects) {
    updateData.subjects = data.subjects.map(s => {
      const theoryMarks = s.theory?.marks || 0;
      const practicalMarks = s.practical?.marks || 0;

      return {
        name: s.name,
        theory: s.theory
          ? { code: s.theory.code, marks: s.theory.marks }
          : undefined,
        practical: s.practical
          ? { code: s.practical.code, marks: s.practical.marks }
          : undefined,
        total: theoryMarks + practicalMarks,
      };
    });
  }

  updateData.updatedBy = new mongoose.Types.ObjectId(userId); // ✅ who updated
  updateData.updatedAt = new Date();

  return resultRepo.updateResult(id, updateData);
};


export const deleteResult = async (id: string, userId: string) => {
  return resultRepo.updateResult(id, {
    isDeleted: true,
    deletedBy: new mongoose.Types.ObjectId(userId), // ✅ who deleted
    deletedAt: new Date(),
  });
};

export const getResultById = async (id: string) => {
  return resultRepo.findResultById(id);
};

export const getResultsBySchool = async (schoolId: string) => {
  return resultRepo.findAllResultsBySchool(schoolId);
};

export const getResultsByStudent = async (studentId: string) => {
  return resultRepo.findResultsByStudent(studentId);
};
