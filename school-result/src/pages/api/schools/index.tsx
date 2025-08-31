import type { NextApiRequest, NextApiResponse } from 'next';
import dbConnect from '@/lib/db';
import { signupSchool, loginSchool, verifySchoolOtp, setSchoolPassword } from '@/controllers/school.controller';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await dbConnect();

  if (req.method === 'POST' && req.query.action === 'signup') {
    return signupSchool(req, res);
  }

  if (req.method === 'POST' && req.query.action === 'verify-otp') {
    return verifySchoolOtp(req, res);
  }

  if (req.method === 'POST' && req.query.action === 'set-password') {
    return setSchoolPassword(req, res);
  }

 
  return res.status(405).json({ message: 'Method Not Allowed' });
}
