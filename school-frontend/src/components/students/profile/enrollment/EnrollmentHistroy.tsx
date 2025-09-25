"use client";
import React, { useState } from "react";
import EnrollmentModal from "@/components/modal/EnrollmentModal";

export default function EnrollmentPanel({ student }: { student: IStudentProfile }) {
  const { enrollments = [] } = student;
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    academicYear: "",
    className: "",
    section: "",
    admissionDate: "",
    status: "Active",
    feeStatus: "Pending",
    scholarship: "",
  });

  const handleAddEnrollment = (data: typeof formData) => {
    // TODO: Send `data` to backend
    console.log("New Enrollment:", data);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-4">
      {/* Header with actions */}
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">Enrollment History</h2>
        <div className="space-x-2">
          <button
            onClick={() => {
              setFormData({
                academicYear: "",
                className: "",
                section: "",
                admissionDate: "",
                status: "Active",
                feeStatus: "Pending",
                scholarship: "",
              });
              setIsModalOpen(true);
            }}
            className="px-3 py-1.5 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700"
          >
            ➕ Add Enrollment
          </button>

          <button
            onClick={() => {
              const last = enrollments[enrollments.length - 1];
              setFormData({
                academicYear: "2025-2026",
                className: last
                  ? `Class ${parseInt(last.className?.split(" ")[1] || "0") + 1}`
                  : "",
                section: last?.section || "",
                admissionDate: new Date().toISOString().split("T")[0],
                status: "Active",
                feeStatus: "Pending",
                scholarship: "",
              });
              setIsModalOpen(true);
            }}
            className="px-3 py-1.5 bg-green-600 text-white rounded-md text-sm hover:bg-green-700"
          >
            ⏫ Promote Student
          </button>
        </div>
      </div>

      {/* Enrollment Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg shadow">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left">Academic Year</th>
              <th className="px-4 py-2 text-left">Class</th>
              <th className="px-4 py-2 text-left">Section</th>
              <th className="px-4 py-2 text-left">Enrollment Date</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-left">Fee Status</th>
              <th className="px-4 py-2 text-left">Scholarship</th>
            </tr>
          </thead>
          <tbody>
            {enrollments?.map((enrollment) => (
              <tr key={enrollment.enrollmentId} className="border-b hover:bg-gray-50">
                <td className="px-4 py-2">{enrollment.academicYear}</td>
                <td className="px-4 py-2">{enrollment.className}</td>
                <td className="px-4 py-2">{enrollment.section}</td>
                <td className="px-4 py-2">
                  {new Date(enrollment.admissionDate).toLocaleDateString()}
                </td>
                <td className="px-4 py-2">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      enrollment.status === "Active"
                        ? "bg-green-100 text-green-800"
                        : enrollment.status === "Promoted"
                        ? "bg-blue-100 text-blue-800"
                        : enrollment.status === "Graduated"
                        ? "bg-gray-100 text-gray-800"
                        : enrollment.status === "Transferred"
                        ? "bg-purple-100 text-purple-800"
                        : enrollment.status === "Dropped Out"
                        ? "bg-red-100 text-red-800"
                        : "bg-orange-100 text-orange-800"
                    }`}
                  >
                    {enrollment.status || "-"}
                  </span>
                </td>
                <td className="px-4 py-2">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      enrollment.feeStatus === "Paid"
                        ? "bg-green-100 text-green-800"
                        : enrollment.feeStatus === "Pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : enrollment.feeStatus === "Exempted"
                        ? "bg-gray-100 text-gray-800"
                        : "bg-orange-100 text-orange-800"
                    }`}
                  >
                    {enrollment.feeStatus || "-"}
                  </span>
                </td>
                <td className="px-4 py-2">{enrollment.scholarship || "None"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <EnrollmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleAddEnrollment}
        formData={formData}
        setFormData={setFormData}
      />
    </div>
  );
}
