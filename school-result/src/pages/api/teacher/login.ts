import type { NextApiRequest, NextApiResponse } from 'next';
import { loginTeacher } from '@/controllers/teacher.controller';
import dbConnect from '@/lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    await dbConnect();
  if (req.method === 'POST') return loginTeacher(req, res);
  return res.status(405).json({ message: 'Method Not Allowed' });
}
