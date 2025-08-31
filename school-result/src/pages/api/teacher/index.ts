import type { NextApiRequest, NextApiResponse } from 'next';
import { createTeacher, getTeachers } from '@/controllers/teacher.controller';
import { withAuth } from '@/middleware/auth';
import dbConnect from '@/lib/db';

 async function handler(req: NextApiRequest, res: NextApiResponse) {
    await dbConnect();
  if (req.method === 'POST') return createTeacher(req, res);
  if (req.method === 'GET') return getTeachers(req, res);
  return res.status(405).json({ message: 'Method Not Allowed' });
}

export default withAuth(['school'])(handler);
