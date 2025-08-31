import EnrollmentModel, { IEnrollmentDocument } from "@/models/enrollment";

export const createEnrollment = async (data: Partial<IEnrollmentDocument>) => {
  return EnrollmentModel.create(data);
};

export const updateEnrollment = async (id: string, data: Partial<IEnrollmentDocument>) => {
  return EnrollmentModel.findByIdAndUpdate(id, data, { new: true });
};

export const deleteEnrollment = async (id: string) => {
  return EnrollmentModel.findByIdAndUpdate(id, { isDeleted: true }, { new: true });
};

export const findEnrollmentById = async (id: string) => {
  return EnrollmentModel.findById(id).populate("studentId").populate("schoolId");
};

export const findAllEnrollmentsBySchool = async (schoolId: string) => {
  return EnrollmentModel.find({ schoolId, isDeleted: false })
    .populate("studentId")
    .sort({ createdAt: -1 });
};
