import type { NextApiRequest, NextApiResponse } from 'next';
import dbConnect from '@/lib/db';
import {
  signupSchool,
  verifySchoolOtp,
  setSchoolPassword,
  forgotPassword,
  changePassword,
  getAllSchools,
} from '@/controllers/school.controller';
import { withAuth, AuthenticatedRequest } from '@/middleware/auth';

async function handler(req: NextApiRequest | AuthenticatedRequest, res: NextApiResponse) {
  await dbConnect();

  // ✅ GET all schools (Admin only)
  if (req.method === 'GET') {
    return getAllSchools(req as AuthenticatedRequest, res);
  }

  // ✅ Public routes
  if (req.method === 'POST' && req.query.action === 'signup') {
    return signupSchool(req, res);
  }

  if (req.method === 'POST' && req.query.action === 'verify-otp') {
    return verifySchoolOtp(req, res);
  }

  if (req.method === 'POST' && req.query.action === 'set-password') {
    return setSchoolPassword(req, res);
  }

  if (req.method === 'POST' && req.query.action === 'forgot-password') {
    return forgotPassword(req, res);
  }

  if (req.method === 'POST' && req.query.action === 'change-password') {
    return changePassword(req, res);
  }

  return res.status(405).json({ message: 'Method Not Allowed' });
}

// ⚡ Wrap only GET with admin auth
export default function securedHandler(req:AuthenticatedRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const adminHandler = withAuth(['admin'])(handler);
    return adminHandler(req, res);
  }
  return handler(req, res);
}
