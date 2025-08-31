import ResultModel, { IResultDocument } from "@/models/result";
import mongoose from "mongoose";

export const createResult = async (data: Partial<IResultDocument>) => {
  const result = new ResultModel(data);
  return result.save();
};

export const updateResult = async (id: string, data: Partial<IResultDocument>) => {
  return ResultModel.findByIdAndUpdate(id, data, { new: true });
};

export const deleteResult = async (id: string) => {
  return ResultModel.findByIdAndUpdate(id, { isDeleted: true }, { new: true });
};

export const findResultById = async (id: string) => {
  return ResultModel.findById(id).populate("studentId enrollmentId schoolId");
};

export const findAllResultsBySchool = async (schoolId: string) => {
  return ResultModel.find({ schoolId: new mongoose.Types.ObjectId(schoolId), isDeleted: false })
    .populate("studentId enrollmentId");
};

export const findResultsByStudent = async (studentId: string) => {
  return ResultModel.find({ studentId: new mongoose.Types.ObjectId(studentId), isDeleted: false });
};
