// src/pages/api/school/secure.ts
import { NextApiResponse } from 'next';
import { withAuth, AuthenticatedRequest } from '@/middleware/auth';

async function handler(req: AuthenticatedRequest, res: NextApiResponse) {
  return res.status(200).json({ message: 'School route', user: req.user });
}

export default withAuth(['school'])(handler);
