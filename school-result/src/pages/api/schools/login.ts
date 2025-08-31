import type { NextApiRequest, NextApiResponse } from 'next';
import dbConnect from '@/lib/db';
import { loginSchool } from '@/controllers/school.controller';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await dbConnect();

  if (req.method === 'POST') {
    return loginSchool(req, res);
  } else {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }
}
