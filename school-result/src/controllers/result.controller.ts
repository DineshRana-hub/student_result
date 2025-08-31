import { NextApiRequest, NextApiResponse } from "next";
import * as resultService from "@/services/result.service";
import { AuthenticatedRequest } from "@/middleware/auth";


export class ResultController {
  static async create(req: AuthenticatedRequest, res: NextApiResponse) {
    try {
      const userId = req.user.id; 
      const result = await resultService.createResult(req.body, userId);
      return res.status(201).json(result);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async update(req: AuthenticatedRequest, res: NextApiResponse) {
    try {
      const { id } = req.query;
      const userId = req.user.id; 
      const result = await resultService.updateResult(id as string, req.body , userId);
      return res.status(200).json(result);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async delete(req:AuthenticatedRequest, res: NextApiResponse) {
    try {
      const { id } = req.query;
      const userId = req.user.id; 
      await resultService.deleteResult(id as string ,userId);
      return res.status(200).json({ message: "Result deleted successfully" });
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async getById(req:  AuthenticatedRequest, res: NextApiResponse) {
    try {
      const { id } = req.query;
      const result = await resultService.getResultById(id as string);
      return res.status(200).json(result);
    } catch (error: any) {
      return res.status(404).json({ message: error.message });
    }
  }

  static async getBySchool(req:  AuthenticatedRequest, res: NextApiResponse) {
    try {
      const { schoolId } = req.query;
      const results = await resultService.getResultsBySchool(schoolId as string);
      return res.status(200).json(results);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async getByStudent(req: AuthenticatedRequest, res: NextApiResponse) {
    try {
      const { studentId } = req.query;
      const results = await resultService.getResultsByStudent(studentId as string);
      return res.status(200).json(results);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }
}
