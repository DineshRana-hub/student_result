"use client";

import React from "react";


function Badge({ status }: { status: IStudent["status"] }) {
  return (
    <span
      className={`inline-block px-2 py-1 text-xs rounded-full font-medium ${
        status === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
      }`}
    >
      {status === "active" ? "Active" : "Inactive"}
    </span>
  );
}

export default function StudentTable({ students }: { students: IStudent[] }) {
  return (
    <div className="overflow-x-auto rounded-md border bg-white">
      <table className="w-full min-w-[900px] table-auto">
        <thead className="bg-gray-50 text-left">
          <tr>
            <th className="px-4 py-3">Student</th>
            <th className="px-4 py-3">Student ID</th>
            <th className="px-4 py-3">Class</th>
            <th className="px-4 py-3">Section</th>
            <th className="px-4 py-3">Guardian</th>
            <th className="px-4 py-3">Contact</th>
            <th className="px-4 py-3">Enrolled</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s, idx) => (
            <tr
              key={s._id}
              className={`${idx % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-gray-100`}
            >
              <td className="px-4 py-3 flex items-center gap-3">
                <img src={s.photoUrl} alt={s.firstName} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <div className="font-medium">{s.firstName} {s.lastName ?? ""}</div>
                </div>
              </td>

              <td className="px-4 py-3">{s.studentId}</td>
              <td className="px-4 py-3">{s.className}</td>
              <td className="px-4 py-3">{s.section ?? "-"}</td>
              <td className="px-4 py-3">{s.guardianName ?? "-"}</td>
              <td className="px-4 py-3">{s.contactNumber ?? "-"}</td>
              <td className="px-4 py-3">{s.enrollmentDate ? new Date(s.enrollmentDate).toLocaleDateString() : "-"}</td>
              <td className="px-4 py-3"><Badge status={s.status} /></td>

              <td className="px-4 py-3 text-right">
                <div className="inline-flex items-center gap-2">
                  <div className="relative inline-block text-left">
                    <button className="px-2 py-1 rounded-md border text-sm">Actions ▾</button>
                    <div className="absolute right-0 mt-2 w-40 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 hidden group-hover:block">
                      {/* for simplicity: toggle with JS or a proper dropdown lib */}
                    </div>
                  </div>
                </div>
              </td>
            </tr>
          ))}

          {students.length === 0 && (
            <tr>
              <td colSpan={9} className="px-4 py-8 text-center text-sm text-gray-500">
                No students found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
