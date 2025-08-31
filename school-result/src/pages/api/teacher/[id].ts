import type { NextApiRequest, NextApiResponse } from 'next';
import { getTeacherById, updateTeacher, deleteTeacher } from '@/controllers/teacher.controller';
import { withAuth } from '@/middleware/auth';
import dbConnect from '@/lib/db';

 async function handler(req: NextApiRequest, res: NextApiResponse) {
    await dbConnect();
  if (req.method === 'GET') return getTeacherById(req, res);
  if (req.method === 'PUT') return updateTeacher(req, res);
  if (req.method === 'DELETE') return deleteTeacher(req, res);
  return res.status(405).json({ message: 'Method Not Allowed' });
}
export default withAuth(['school'])(handler);