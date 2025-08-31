// pages/api/schools/upload-doc.ts
import type { NextApiResponse } from 'next';
import dbConnect from '@/lib/db';
import { withAuth, AuthenticatedRequest } from '@/middleware/auth';
import { uploadDocument } from '@/controllers/school.controller';

async function handler(req: AuthenticatedRequest, res: NextApiResponse) {
  await dbConnect();

  if (req.method === 'POST') {
    return uploadDocument(req, res);
  }

  return res.status(405).json({ message: 'Method Not Allowed' });
}

export default withAuth(['school'])(handler);
