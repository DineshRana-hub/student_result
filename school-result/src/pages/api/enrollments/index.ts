import { NextApiResponse } from "next";
import { EnrollmentController } from "@/controllers/enrollment.controller";
import { withAuth, AuthenticatedRequest } from "@/middleware/auth";

export default async function handler(req: AuthenticatedRequest, res: NextApiResponse) {
  if (req.method === "POST") {
    return withAuth(["school"])(EnrollmentController.create)(req, res);
  }
  if (req.method === "GET") {
    return withAuth(["school"])(EnrollmentController.getAll)(req, res);
  }
  return res.status(405).json({ message: "Method not allowed" });
}
