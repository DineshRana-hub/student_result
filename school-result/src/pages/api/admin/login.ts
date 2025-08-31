import type { NextApiRequest, NextApiResponse } from 'next';
import dbConnect from '@/lib/db';
import { loginAdmin } from '@/controllers/admin.controller';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await dbConnect();

  if (req.method === 'POST') {
    return loginAdmin(req, res);
  } else {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }
}
