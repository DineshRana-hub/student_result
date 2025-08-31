import { NextApiResponse } from "next";
import { EnrollmentController } from "@/controllers/enrollment.controller";
import { withAuth, AuthenticatedRequest } from "@/middleware/auth";


export default async function handler(req: AuthenticatedRequest, res: NextApiResponse) {
  if (req.method === "PUT") {
    return withAuth(["school"])(EnrollmentController.update)(req, res);
  }
  if (req.method === "DELETE") {
    return withAuth(["school"])(EnrollmentController.delete)(req, res);
  }
  if (req.method === "GET") {
    return withAuth(["school"])(EnrollmentController.getById)(req, res);
  }
  return res.status(405).json({ message: "Method not allowed" });
}
