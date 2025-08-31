import School, { ISchoolDocument } from '@/models/School';

export const findAllSchools = async (): Promise<ISchoolDocument[]> => {
  return await School.find({ isDeleted: false });
};

export const findSchoolById = async (id: string): Promise<ISchoolDocument | null> => {
  return await School.findOne({ _id: id, isDeleted: false });
};

export const findSchoolByEmail = async (email: string): Promise<ISchoolDocument | null> => {
  return await School.findOne({ email, isDeleted: false });
};

export const createSchool = async (data: Partial<ISchoolDocument>): Promise<ISchoolDocument> => {
  return await School.create(data);
};

export const updateSchool = async (
  id: string,
  data: Partial<ISchoolDocument>
): Promise<ISchoolDocument | null> => {
  return await School.findByIdAndUpdate(id, data, { new: true });
};

export const softDeleteSchool = async (id: string): Promise<ISchoolDocument | null> => {
  return await School.findByIdAndUpdate(id, { isDeleted: true }, { new: true });
};

export const hardDeleteSchool = async (id: string): Promise<ISchoolDocument | null> => {
  return await School.findByIdAndDelete(id);
};

export const verifySchool = async (id: string): Promise<ISchoolDocument | null> => {
  return await School.findByIdAndUpdate(id, { isVerified: true }, { new: true });
};



export const addSchoolDocument = async (
  id: string,
  fileUrl: string
): Promise<ISchoolDocument | null> => {
  return await School.findByIdAndUpdate(
    id,
    { $push: { documents: { fileUrl } } },
    { new: true }
  );
};