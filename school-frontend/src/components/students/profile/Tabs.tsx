"use client";

import React from "react";

export default function Tabs({ active, onChange }: { active: "enrollment" | "results"; onChange: (t: "enrollment" | "results") => void; }) {
  return (
    <div className="flex items-center gap-2 bg-white rounded-lg p-1 shadow-sm">
      <button
        onClick={() => onChange("enrollment")}
        className={`px-4 py-2 rounded-lg text-sm ${active === "enrollment" ? "bg-blue-600 text-white" : "text-gray-700"}`}
      >
        Enrollment
      </button>
      <button
        onClick={() => onChange("results")}
        className={`px-4 py-2 rounded-lg text-sm ${active === "results" ? "bg-blue-600 text-white" : "text-gray-700"}`}
      >
        Results
      </button>
    </div>
  );
}
