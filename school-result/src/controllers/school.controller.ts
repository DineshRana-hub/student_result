import { NextApiRequest, NextApiResponse } from 'next';
import * as schoolService from '@/services/school.service';
import { ISchoolSignupDto, ISchoolLoginDto } from '@/types/school';
import { AuthenticatedRequest } from '@/middleware/auth';
import { verifySchoolByAdmin } from '@/services/admin.service';
import { verifyToken } from '@/services/school.service';

export const signupSchool = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const body: ISchoolSignupDto = req.body;
    const school = await schoolService.signupSchool(body);
    return res.status(201).json(school);
  } catch (error: any) {
    return res.status(400).json({ error: error.message });
  }
};

export const verifySchoolOtp = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const { email, otp } = req.body;
    const result = await schoolService.verifySchoolOtp(email, otp);
    return res.status(200).json(result);
  } catch (error: any) {
    return res.status(400).json({ error: error.message });
  }
};

// Set Password (after OTP verification)
export const setSchoolPassword = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const { email, password } = req.body;
    const result = await schoolService.setSchoolPassword(email, password);
    return res.status(200).json(result);
  } catch (error: any) {
    return res.status(400).json({ error: error.message });
  }
};

export const loginSchool = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const body: ISchoolLoginDto = req.body;
    const data = await schoolService.loginSchool(body);
    return res.status(200).json(data);
  } catch (error: any) {
    return res.status(400).json({ error: error.message });
  }
};

export const getAllSchools = async (req: AuthenticatedRequest, res: NextApiResponse) => {
  try {
    const { q, location, status, page = '1', pageSize = '10' } = req.query;

    const result = await schoolService.getSchools({
      q: q as string,
      location: location as string,
      status: status as string,
      page: parseInt(page as string, 10),
      pageSize: parseInt(pageSize as string, 10),
    });

    return res.status(200).json(result);
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

export const getSchoolById = async (req: AuthenticatedRequest, res: NextApiResponse) => {
  try {
    const { id } = req.query as { id: string };
    const school = await schoolService.getSchoolById(id);
    if (!school) return res.status(404).json({ error: 'School not found' });
    return res.status(200).json(school);
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

export const updateSchool = async (req: AuthenticatedRequest, res: NextApiResponse) => {
  try {
    const { id } = req.query as { id: string };
    const updatedSchool = await schoolService.updateSchool(id, req.body);
    if (!updatedSchool) return res.status(404).json({ error: 'School not found' });
    return res.status(200).json(updatedSchool);
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

export const softDeleteSchool = async (req: AuthenticatedRequest, res: NextApiResponse) => {
  try {
    const { id } = req.query as { id: string };
    const school = await schoolService.softDeleteSchool(id);
    if (!school) return res.status(404).json({ error: 'School not found' });
    return res.status(200).json({ message: 'School soft deleted successfully' });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

export const hardDeleteSchool = async (req: AuthenticatedRequest, res: NextApiResponse) => {
  try {
    const { id } = req.query as { id: string };
    const school = await schoolService.hardDeleteSchool(id);
    if (!school) return res.status(404).json({ error: 'School not found' });
    return res.status(200).json({ message: 'School permanently deleted' });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

export const uploadDocument = async (req: AuthenticatedRequest, res: NextApiResponse) => {
  try {
    const { fileUrl } = req.body;
    const schoolId = req.user?.id as string;

    const school = await schoolService.uploadDocument(schoolId, fileUrl);

    return res.status(200).json({
      message: 'Document uploaded successfully',
      school,
    });
  } catch (error: any) {
    return res.status(400).json({ error: error.message });
  }
};

export const verifySchoolController = async (req: AuthenticatedRequest, res: NextApiResponse) => {
  if (req.method !== "PATCH") {
    return res.status(405).json({ message: "Method Not Allowed" });
  }

  try {
    const { id } = req.query;
    const updatedSchool = await verifySchoolByAdmin(id as string);

    return res.status(200).json({
      message: "School verified successfully",
      school: updatedSchool,
    });
  } catch (error: any) {
    return res.status(400).json({ message: error.message });
  }
};

// controllers/school.controller.ts

export const changePassword = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) return res.status(401).json({ error: "Unauthorized" });

    const decoded: any = verifyToken(token); // already in your service
    const response = await schoolService.changePassword(decoded.id, oldPassword, newPassword);

    return res.status(200).json(response);
  } catch (error: any) {
    return res.status(400).json({ error: error.message });
  }
};

// controllers/school.controller.ts



export const forgotPassword = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: "Email is required" });

    const response = await schoolService.forgotPassword(email);
    return res.status(200).json(response);
  } catch (error: any) {
    return res.status(400).json({ error: error.message });
  }
};
