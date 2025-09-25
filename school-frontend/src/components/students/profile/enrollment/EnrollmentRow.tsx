// src/components/enrollment/EnrollmentRow.tsx
import { StatusBadge } from "@/components/ui/badge";

interface EnrollmentRowProps {
  enrollment: {
    year: string;
    className: string;
    section: string;
    rollNo: string;
    date: string;
    status: string;
    feeStatus: string;
    scholarship?: string;
  };
}

export function EnrollmentRow({ enrollment }: EnrollmentRowProps) {
  return (
    <tr className="hover:bg-gray-50 transition">
      {/* Timeline */}
      <td className="relative w-6 align-top">
        <div className="absolute left-1/2 -translate-x-1/2 h-full border-l-2 border-gray-200"></div>
        <div className="relative z-10 w-3 h-3 bg-blue-500 rounded-full mx-auto mt-2"></div>
      </td>

      <td className="px-4 py-3">{enrollment.year}</td>
      <td className="px-4 py-3">{enrollment.className}</td>
      <td className="px-4 py-3">{enrollment.section}</td>
      <td className="px-4 py-3">{enrollment.rollNo}</td>
      <td className="px-4 py-3">{enrollment.date}</td>
      <td className="px-4 py-3">
        <StatusBadge label={enrollment.status} type="status" />
      </td>
      <td className="px-4 py-3">
        <StatusBadge label={enrollment.feeStatus} type="fee" />
      </td>
      <td className="px-4 py-3">
        {enrollment.scholarship || "None"}
      </td>
    </tr>
  );
}
