"use client";

import React from "react";
import Input from "../ui/Input";
import FormCard from "../ui/FormCard";
import { Calendar } from "lucide-react";

export default function EnrollmentForm({
  form,
  setForm,
}: {
  form: any;
  setForm: (f: any) => void;
}) {
  return (
    <FormCard title="Enrollment Information" icon={<Calendar className="w-5 h-5" />}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Input
          id="admissionDate"
          type="date"
          label="Admission Date"
          value={form.admissionDate}
          onChange={(v) => setForm({ ...form, admissionDate: v })}
        />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Current Class
          </label>
          <select
            value={form.className}
            onChange={(e) => setForm({ ...form, className: e.target.value })}
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-200"
          >
            <option value="">Select Class</option>
            {Array.from({ length: 12 }, (_, i) => `Class ${i + 1}`).map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Section
          </label>
          <select
            value={form.section}
            onChange={(e) => setForm({ ...form, section: e.target.value })}
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-200"
          >
            <option value="">Select Section</option>
            {["A", "B", "C", "D"].map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>
    </FormCard>
  );
}
