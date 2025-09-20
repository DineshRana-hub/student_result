import React from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SchoolTable({ schools }: { schools: ISchool[] }) {

  const [selectedSchool, setSelectedSchool] = useState<ISchool | null>(null);

    const router = useRouter();

  return (
    <div className="overflow-x-auto rounded-md border">
      <table className="w-full table-auto min-w-[800px]">
        <thead className="bg-white/50 text-left">
          <tr>
            <th className="px-4 py-3">School</th>
            <th className="px-4 py-3">Email</th>
            <th className="px-4 py-3">Phone</th>
            <th className="px-4 py-3">Location</th>
            <th className="px-4 py-3">Principal</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {schools.map((s) => (
            <tr key={s._id} className="border-t hover:bg-gray-50">
              <td className="px-4 py-3 font-medium">{s.name}</td>
              <td className="px-4 py-3">{s.email ?? "-"}</td>
              <td className="px-4 py-3">{s.phoneNumber ?? "-"}</td>
              <td className="px-4 py-3">{s.location ?? "-"}</td>
              <td className="px-4 py-3">
                {s.principal?.name
                  ? `${s.principal.name} (${s.principal.email ?? "-"})`
                  : "-"}
              </td>
              <td className="px-4 py-3">
                <span
                  className={`inline-block px-2 py-1 rounded-full text-xs capitalize
                    ${
                      s.status === "verified"
                        ? "bg-green-100 text-green-800"
                        : s.status === "pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-red-100 text-red-800"
                    }`}
                >
                  {s.status}
                </span>
              </td>
              <td className="px-4 py-3">
                <div className="flex gap-2">
                 <button
                    className="text-sm px-2 py-1 border rounded hover:bg-gray-100"
                    onClick={() => router.push(`/school/${s._id}`)}
                  >
                    View
                  </button>
               
                </div>
              </td>
            </tr>
          ))}
          {schools.length === 0 && (
            <tr>
              <td
                colSpan={7}
                className="px-4 py-6 text-center text-gray-500 text-sm"
              >
                No schools found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
