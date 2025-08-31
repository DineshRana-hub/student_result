import Admin, { IAdminDocument } from '@/models/Admin';

export const findAdminByEmail = async (email: string): Promise<IAdminDocument | null> => {
  return await Admin.findOne({ email });
};

export const createAdmin = async (data: Partial<IAdminDocument>): Promise<IAdminDocument> => {
  return await Admin.create(data);
};

export const findAdminById = async (id: string): Promise<IAdminDocument | null> => {
  return await Admin.findById(id);
};
