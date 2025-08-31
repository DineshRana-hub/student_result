// pages/api/admin/verify-school/[id].ts
import dbConnect from "@/lib/db";
import { withAuth } from "@/middleware/auth";
import { verifySchoolController } from "@/controllers/school.controller";

async function handler(req: any, res: any) {
  await dbConnect();
  return verifySchoolController(req, res);
}

export default withAuth(["admin"])(handler);
