import Student, { IStudentDocument } from "@/models/student";

export const createStudent = async (schoolId: string, data: Partial<IStudentDocument>): Promise<IStudentDocument> => {
  return await Student.create({ ...data, schoolId });
};

export const getStudentsBySchool = async (
  schoolId: string,
  grade?: string,
  page = 1,
  limit = 10
): Promise<{ students: IStudentDocument[]; total: number }> => {
  const query: any = { schoolId, isDeleted: false };
  if (grade) query.grade = grade;

  const students = await Student.find(query)
    .skip((page - 1) * limit)
    .limit(limit)
    .exec();

  const total = await Student.countDocuments(query);

  return { students, total };
};

export const getStudentById = async (schoolId: string, studentId: string): Promise<IStudentDocument | null> => {
  return await Student.findOne({ _id: studentId, schoolId, isDeleted: false });
};

export const updateStudent = async (schoolId: string, studentId: string, data: Partial<IStudentDocument>): Promise<IStudentDocument | null> => {
  return await Student.findOneAndUpdate(
    { _id: studentId, schoolId, isDeleted: false },
    data,
    { new: true }
  );
};

export const softDeleteStudent = async (schoolId: string, studentId: string): Promise<IStudentDocument | null> => {
  return await Student.findOneAndUpdate(
    { _id: studentId, schoolId },
    { isDeleted: true },
    { new: true }
  );
};
