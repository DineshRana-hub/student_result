import { NextApiResponse } from "next";
import { AuthenticatedRequest } from "@/middleware/auth"; // adjust path
import * as studentService from "@/services/student.service";
import { StudentCreateDto, StudentUpdateDto } from "@/dto/student.dto";

export class StudentController {
  static async create(req: AuthenticatedRequest, res: NextApiResponse) {
    try {
      const schoolId = req.user?.id; // now type-safe
      if (!schoolId) return res.status(401).json({ message: "Unauthorized" });

      const dto = new StudentCreateDto(req.body);
      const student = await studentService.addStudent(schoolId, dto);
      return res.status(201).json(student);
    } catch (error) {
      return res.status(500).json({ message: "Error creating student", error });
    }
  }

  static async getAll(req: AuthenticatedRequest, res: NextApiResponse) {
    try {
      const schoolId = req.user?.id;
      if (!schoolId) return res.status(401).json({ message: "Unauthorized" });

      const { grade, page = "1", limit = "10" } = req.query;

      const result = await studentService.listStudents(
        schoolId,
        grade ? String(grade) : undefined,
        parseInt(page as string, 10),
        parseInt(limit as string, 10)
      );

      return res.status(200).json(result);
    } catch (error) {
      return res.status(500).json({ message: "Error fetching students", error });
    }
  }

  static async getById(req: AuthenticatedRequest, res: NextApiResponse) {
    try {
      const schoolId = req.user?.id;
      if (!schoolId) return res.status(401).json({ message: "Unauthorized" });

      const { studentId } = req.query;
      const student = await studentService.findStudent(schoolId, studentId as string);
      if (!student) return res.status(404).json({ message: "Student not found" });
      return res.status(200).json(student);
    } catch (error) {
      return res.status(500).json({ message: "Error fetching student", error });
    }
  }

  static async update(req: AuthenticatedRequest, res: NextApiResponse) {
    try {
      const schoolId = req.user?.id;
      if (!schoolId) return res.status(401).json({ message: "Unauthorized" });

      const { studentId } = req.query;
      const dto = new StudentUpdateDto(req.body);
      const student = await studentService.editStudent(schoolId, studentId as string, dto);
      if (!student) return res.status(404).json({ message: "Student not found" });
      return res.status(200).json(student);
    } catch (error) {
      return res.status(500).json({ message: "Error updating student", error });
    }
  }

  static async delete(req: AuthenticatedRequest, res: NextApiResponse) {
    try {
      const schoolId = req.user?.id;
      if (!schoolId) return res.status(401).json({ message: "Unauthorized" });

      const { studentId } = req.query;
      const student = await studentService.removeStudent(schoolId, studentId as string);
      if (!student) return res.status(404).json({ message: "Student not found" });
      return res.status(200).json({ message: "Student soft-deleted successfully" });
    } catch (error) {
      return res.status(500).json({ message: "Error deleting student", error });
    }
  }
}
