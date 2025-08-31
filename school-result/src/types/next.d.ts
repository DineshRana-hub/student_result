import { NextApiRequest } from "next";

export interface AuthUser {
  id: string;
  email?: string;
  role?: string;
}

export interface AuthenticatedRequest extends NextApiRequest {
  user: AuthUser;
}
