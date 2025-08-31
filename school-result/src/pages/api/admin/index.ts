import type { NextApiRequest, NextApiResponse } from 'next';
import dbConnect from '@/lib/db';
import { signupAdmin, loginAdmin } from '@/controllers/admin.controller';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await dbConnect();

  const { method } = req;

  switch (method) {
    case 'POST':
      return signupAdmin(req, res);
    default:
      return res.status(405).json({ message: 'Method Not Allowed' });
  }
}
