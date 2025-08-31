import { NextApiRequest, NextApiResponse } from 'next';
import jwt, { JwtPayload } from 'jsonwebtoken';

import fs from 'fs';
import path from 'path';

export interface JwtPayloadWithId extends JwtPayload {
  id: string;
  role: string;
}

export interface AuthenticatedRequest extends NextApiRequest {
  user: JwtPayloadWithId;
}

const publicKey = fs.readFileSync(path.join(process.cwd(), 'public.key'), 'utf8');

export const withAuth =
  (allowedRoles: string[] = []) =>
  (
    handler: (req: AuthenticatedRequest, res: NextApiResponse) => void | Promise<void>
  ) => {
    return async (req: AuthenticatedRequest, res: NextApiResponse) => {
      try {
        const authHeader = req.headers.authorization;

        if (!authHeader?.startsWith('Bearer ')) {
          return res.status(401).json({ message: 'No token provided!' });
        }

        const token = authHeader.split(' ')[1];

        const decoded = jwt.verify(token, publicKey, {
          algorithms: ['RS256'],
        }) as JwtPayloadWithId;

        // Role check
        if (allowedRoles.length && !allowedRoles.includes(decoded.role)) {
          return res.status(403).json({ message: 'Forbidden' });
        }

        req.user = decoded;
        return handler(req, res);
      } catch (error) {
        return res.status(401).json({ message: 'Invalid or expired token' });
      }
    };
  };
