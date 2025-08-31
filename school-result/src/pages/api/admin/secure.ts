// src/pages/api/admin/secure.ts
import type { NextApiResponse } from 'next';
import dbConnect from '@/lib/db';
import { withAuth, AuthenticatedRequest } from '@/middleware/auth';

async function handler(req: AuthenticatedRequest, res: NextApiResponse) {
  await dbConnect();
  return res.status(200).json({ message: 'Protected Admin Route', user: req.user });
}

export default withAuth(['admin'])(handler);
