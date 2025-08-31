import { NextApiRequest, NextApiResponse } from "next";
import { StudentController } from "@/controllers/student.controller";
import { withAuth , AuthenticatedRequest } from "@/middleware/auth";

export default async function handler(req: AuthenticatedRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    return withAuth(["school"])(StudentController.getById)(req, res);
  }
  if (req.method === "PATCH") {
    return withAuth(["school"])(StudentController.update)(req, res);
  }
  if (req.method === "DELETE") {
    return withAuth(["school"])(StudentController.delete)(req, res);
  }
  return res.status(405).json({ message: "Method not allowed" });
}
