import { NextApiRequest, NextApiResponse } from "next";
import { StudentController } from "@/controllers/student.controller";
import { withAuth , AuthenticatedRequest} from "@/middleware/auth"; // ensures only school can access

export default async function handler(req: AuthenticatedRequest, res: NextApiResponse) {
  if (req.method === "POST") {
    return withAuth(["school"])(StudentController.create)(req, res);
  }
  if (req.method === "GET") {
    return withAuth(["school"])(StudentController.getAll)(req, res);
  }
  return res.status(405).json({ message: "Method not allowed" });
}
