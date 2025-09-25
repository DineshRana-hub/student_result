"use client";

import React from "react";

export default function StudentCard({ student }: { student: IStudentProfile }) {
  return (
    <div className="bg-white rounded-2xl shadow p-6 text-center max-w-sm mx-auto">
      {/* Photo on top */}
      <img
        src={student.photoUrl ?? "/images/student-placeholder.png"}
        alt={student.firstName}
        className="w-28 h-28 mx-auto rounded-full object-cover border mb-4"
      />

      {/* Name + ID */}
      <h2 className="text-xl font-semibold">
        {student.firstName} {student.lastName}
      </h2>
      <div className="text-sm text-muted-foreground">{student.studentId}</div>

      {/* Class & Section */}
      <div className="mt-2 text-sm flex justify-center items-center gap-2">
        <span>
          {student.className} • {student.section}
        </span>
        <span className="inline-block text-xs px-2 py-1 rounded-full bg-green-100 text-green-800">
          Active
        </span>
      </div>

      {/* Extra info */}
      <div className="mt-6 space-y-2 text-sm text-gray-700 text-left">
        <div>
          <strong>Guardian:</strong> {student.guardianName ?? "-"}
        </div>
        <div>
          <strong>Contact:</strong> {student.contactNumber ?? "-"}
        </div>
        <div>
          <strong>DOB:</strong>{" "}
          {student.dob ? new Date(student.dob).toLocaleDateString() : "-"}
        </div>
        <div>
          <strong>Gender:</strong> {student.gender ?? "-"}
        </div>
        <div>
          <strong>School ID:</strong> {student.schoolId ?? "-"}
        </div>
      </div>
    </div>
  );
}
