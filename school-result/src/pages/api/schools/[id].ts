import type { NextApiRequest, NextApiResponse } from 'next';
import dbConnect from '@/lib/db';
import {
  getSchoolById,
  updateSchool,
  softDeleteSchool,
  hardDeleteSchool,
} from '@/controllers/school.controller';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await dbConnect();

  const { method } = req;

  switch (method) {
    case 'GET':
      return getSchoolById(req, res);
    case 'PUT':
      return updateSchool(req, res);
    case 'PATCH': // Soft delete
      return softDeleteSchool(req, res);
    case 'DELETE':
      return hardDeleteSchool(req, res);
    default:
      return res.status(405).json({ message: 'Method Not Allowed' });
  }
}
