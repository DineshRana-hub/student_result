import { NextApiRequest, NextApiResponse } from "next";
import { ResultController } from "@/controllers/result.controller";
import { withAuth , AuthenticatedRequest} from "@/middleware/auth";
import dbConnect from "@/lib/db";

export default async function handler(req: AuthenticatedRequest, res: NextApiResponse) {
   await dbConnect();
  if (req.method === "POST") {
    return withAuth(["teacher", "school"])(ResultController.create)(req, res);
  }
  if (req.method === "GET") {
    return withAuth(["teacher", "school"])(ResultController.getBySchool)(req, res);
  }
  return res.status(405).json({ message: "Method not allowed" });
}
