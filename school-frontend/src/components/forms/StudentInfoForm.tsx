"use client";

import React from "react";
import Input from "../ui/Input";
import FormCard from "../ui/FormCard";
import { User, Calendar, MapPin, Image as ImageIcon } from "lucide-react";

export default function StudentInfoForm({
  form,
  setForm,
}: {
  form: any;
  setForm: (f: any) => void;
}) {
  return (
    <FormCard title="Student Information" icon={<User className="w-5 h-5" />}>
      <div className="space-y-4">
        <Input
          id="admissionNo"
          label="Admission No"
          value={form.admissionNo}
          onChange={(v) => setForm({ ...form, admissionNo: v })}
          placeholder="Optional"
        />
        <Input
          id="fullName"
          label="Full Name"
          required
          value={form.fullName}
          onChange={(v) => setForm({ ...form, fullName: v })}
          placeholder="Enter full name"
        />
        <Input
          id="dob"
          type="date"
          label="Date of Birth"
          value={form.dob}
          onChange={(v) => setForm({ ...form, dob: v })}
        />
        {/* Gender segmented buttons */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Gender
          </label>
          <div className="flex gap-2">
            {["Male", "Female", "Other"].map((g) => (
              <button
                key={g}
                type="button"
                className={`flex-1 px-3 py-2 rounded-lg border ${
                  form.gender === g
                    ? "bg-blue-600 text-white"
                    : "bg-gray-50 text-gray-700"
                }`}
                onClick={() => setForm({ ...form, gender: g })}
              >
                {g}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Address
          </label>
          <textarea
            rows={3}
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-200"
            placeholder="Enter address"
          />
        </div>
        {/* Upload photo */}
        <div className="flex flex-col items-center">
          <img
            src={form.photoUrl || "/images/student-placeholder.png"}
            alt="student"
            className="w-24 h-24 rounded-full object-cover border mb-2"
          />
          <button
            type="button"
            className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg border bg-gray-50 hover:bg-gray-100"
          >
            <ImageIcon className="w-4 h-4" /> Upload
          </button>
        </div>
      </div>
    </FormCard>
  );
}
