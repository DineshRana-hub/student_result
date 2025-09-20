import School, { ISchoolDocument } from '@/models/School';

interface FindSchoolsParams {
  q?: string;
  location?: string;
  status?: string;
  page?: number;
  pageSize?: number;
}

export const findSchools = async ({
  q,
  location,
  status,
  page = 1,
  pageSize = 10,
}: FindSchoolsParams): Promise<{ data: ISchoolDocument[]; total: number }> => {
  const filter: any = { isDeleted: false };
if (q) {
    filter.$or = [
      { name: { $regex: q, $options: 'i' } },
      { email: { $regex: q, $options: 'i' } },
    ];
  }
  if (location && location !== 'all') {
    filter.location = location;
  }
  if (status && status !== 'all') {
    filter.status = status;
  }
const total = await School.countDocuments(filter);
const data = await School.find(filter)
    .skip((page - 1) * pageSize)
    .limit(pageSize)
    .sort({ createdAt: -1 });

  return { data, total };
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