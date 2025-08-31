import { NextApiResponse } from "next";
import { ResultController } from "@/controllers/result.controller";
import { withAuth , AuthenticatedRequest} from "@/middleware/auth";
import dbConnect from "@/lib/db";

export default async function handler(req: AuthenticatedRequest, res: NextApiResponse) {
   await dbConnect();
  if (req.method === "GET") {
    return withAuth(["teacher", "school"])(ResultController.getById)(req, res);
  }
  if (req.method === "PUT") {
    return withAuth(["teacher", "school"])(ResultController.update)(req, res);
  }
  if (req.method === "DELETE") {
    return withAuth(["school"])(ResultController.delete)(req, res); // only school/principal can delete
  }
  return res.status(405).json({ message: "Method not allowed" });
}
