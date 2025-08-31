import { createStudent, getStudentsBySchool, getStudentById, updateStudent, softDeleteStudent } from "@/repositories/student.repository";
import { StudentCreateDto, StudentUpdateDto } from "@/dto/student.dto";
import { IStudentDocument } from "@/models/student";

export const addStudent = async (schoolId: string, dto: StudentCreateDto): Promise<IStudentDocument> => {
  return await createStudent(schoolId, dto);
};

export const listStudents = async (
  schoolId: string,
  grade?: string,
  page = 1,
  limit = 10
): Promise<{
  students: IStudentDocument[];
  pagination: { total: number; page: number; limit: number; totalPages: number };
}> => {
  const { students, total } = await getStudentsBySchool(
    schoolId,
    grade,
    page,
    limit
  );

  return {
    students,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const findStudent = async (schoolId: string, studentId: string): Promise<IStudentDocument | null> => {
  return await getStudentById(schoolId, studentId);
};

export const editStudent = async (schoolId: string, studentId: string, dto: StudentUpdateDto): Promise<IStudentDocument | null> => {
  return await updateStudent(schoolId, studentId, dto);
};

export const removeStudent = async (schoolId: string, studentId: string): Promise<IStudentDocument | null> => {
  return await softDeleteStudent(schoolId, studentId);
};
