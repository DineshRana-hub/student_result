// src/components/enrollment/StatusBadge.tsx
interface StatusBadgeProps {
  label: string;
  type: "status" | "fee";
}

const statusColors: Record<string, string> = {
  Active: "bg-green-100 text-green-700",
  Promoted: "bg-blue-100 text-blue-700",
  Graduated: "bg-gray-200 text-gray-700",
  Pending: "bg-orange-100 text-orange-700",
  "Dropped Out": "bg-red-100 text-red-700",
};

const feeColors: Record<string, string> = {
  Paid: "bg-green-100 text-green-700",
  Pending: "bg-yellow-100 text-yellow-700",
  Exempted: "bg-gray-200 text-gray-700",
};

export function StatusBadge({ label, type }: StatusBadgeProps) {
  const colors = type === "status" ? statusColors : feeColors;

  return (
    <span
      className={`px-3 py-1 text-xs font-medium rounded-full ${
        colors[label] || "bg-gray-100 text-gray-600"
      }`}
    >
      {label}
    </span>
  );
}
