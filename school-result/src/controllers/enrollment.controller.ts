import { NextApiRequest, NextApiResponse } from "next";
import * as enrollmentService from "@/services/enrollment.service";

export class EnrollmentController {
  static async create(req: NextApiRequest, res: NextApiResponse) {
    try {
      const schoolId = (req as any).user.id; // from auth middleware
      const enrollment = await enrollmentService.createEnrollment({ ...req.body, schoolId });
      return res.status(201).json(enrollment);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async update(req: NextApiRequest, res: NextApiResponse) {
    try {
      const { id } = req.query;
      const updated = await enrollmentService.updateEnrollment(id as string, req.body);
      return res.status(200).json(updated);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async delete(req: NextApiRequest, res: NextApiResponse) {
    try {
      const { id } = req.query;
      const deleted = await enrollmentService.deleteEnrollment(id as string);
      return res.status(200).json(deleted);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async getById(req: NextApiRequest, res: NextApiResponse) {
    try {
      const { id } = req.query;
      const enrollment = await enrollmentService.getEnrollmentById(id as string);
      return res.status(200).json(enrollment);
    } catch (error: any) {
      return res.status(404).json({ message: error.message });
    }
  }

  static async getAll(req: NextApiRequest, res: NextApiResponse) {
    try {
      const schoolId = (req as any).user.id; // from auth middleware
      const enrollments = await enrollmentService.getEnrollmentsBySchool(schoolId);
      return res.status(200).json(enrollments);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }
}
