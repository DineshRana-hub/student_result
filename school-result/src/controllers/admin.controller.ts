import { NextApiRequest, NextApiResponse } from 'next';
import * as adminService from '@/services/admin.service';
import { IAdminLoginDto, IAdmin } from '@/types/admin';

export const signupAdmin = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const body: IAdmin = req.body;
    const admin = await adminService.signupAdmin(body);
    return res.status(201).json(admin);
  } catch (error: any) {
    return res.status(400).json({ error: error.message });
  }
};

export const loginAdmin = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const body: IAdminLoginDto = req.body;
    const data = await adminService.loginAdmin(body);
    return res.status(200).json(data);
  } catch (error: any) {
    return res.status(400).json({ error: error.message });
  }
};

export const verifySchool = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const { id } = req.query as { id: string };
    const school = await adminService.verifySchoolByAdmin(id);
    return res.status(200).json({ message: 'School verified successfully', school });
  } catch (error: any) {
    return res.status(400).json({ error: error.message });
  }
};
