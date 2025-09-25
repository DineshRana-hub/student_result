"use client";

import React, { useState } from "react";
import StudentInfoForm from "@/components/forms/StudentInfoForm";
import GuardianInfoForm from "@/components/forms/GuardianInfoForm";
import EnrollmentForm from "@/components/forms/EnrollmentForm";
import Button from "@/components/ui/Button";
import { Check, X } from "lucide-react";

export default function AddStudentPage() {
  const [form, setForm] = useState<any>({
    admissionNo: "",
    fullName: "",
    dob: "",
    gender: "",
    address: "",
    photoUrl: "",
    guardianName: "",
    guardianRelation: "",
    guardianPhone: "",
    guardianEmail: "",
    guardianOccupation: "",
    admissionDate: "",
    className: "",
    section: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Submitted:", form);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Add New Student</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Top 2 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <StudentInfoForm form={form} setForm={setForm} />
          <GuardianInfoForm form={form} setForm={setForm} />
        </div>

        {/* Full width enrollment info */}
        <EnrollmentForm form={form} setForm={setForm} />

        {/* Footer buttons */}
        <div className="flex justify-center gap-4 pt-4">
          <Button variant="secondary" type="button">
            <X className="w-4 h-4" /> Cancel
          </Button>
          <Button type="submit" variant="primary">
            <Check className="w-4 h-4" /> Save Student
          </Button>
        </div>
      </form>
    </div>
  );
}
