import * as teacherService from '@/services/teacher.service';
import { NextApiRequest, NextApiResponse } from 'next';

export const createTeacher = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const teacher = await teacherService.createTeacher(req.body);
    return res.status(201).json(teacher);
  } catch (error: any) {
    return res.status(400).json({ message: error.message });
  }
};

export const getTeachers = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const { schoolId } = req.query;
    const teachers = await teacherService.getTeachersBySchool(schoolId as string);
    return res.status(200).json(teachers);
  } catch (error: any) {
    return res.status(400).json({ message: error.message });
  }
};

export const getTeacherById = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const teacher = await teacherService.getTeacherById(req.query.id as string);
    return res.status(200).json(teacher);
  } catch (error: any) {
    return res.status(400).json({ message: error.message });
  }
};

export const updateTeacher = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const teacher = await teacherService.updateTeacher(req.query.id as string, req.body);
    return res.status(200).json(teacher);
  } catch (error: any) {
    return res.status(400).json({ message: error.message });
  }
};

export const deleteTeacher = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const teacher = await teacherService.deleteTeacher(req.query.id as string);
    return res.status(200).json(teacher);
  } catch (error: any) {
    return res.status(400).json({ message: error.message });
  }
};

export const loginTeacher = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const result = await teacherService.loginTeacher(req.body);
    return res.status(200).json(result);
  } catch (error: any) {
    return res.status(400).json({ message: error.message });
  }
};
