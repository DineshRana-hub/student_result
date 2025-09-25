"use client";

import React from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

interface EnrollmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  formData: {
    academicYear: string;
    className: string;
    section: string;
    admissionDate: string;
    status: string;
    feeStatus: string;
    scholarship: string;
  };
  setFormData: React.Dispatch<
    React.SetStateAction<{
      academicYear: string;
      className: string;
      section: string;
      admissionDate: string;
      status: string;
      feeStatus: string;
      scholarship: string;
    }>
  >;
}

export default function EnrollmentModal({
  isOpen,
  onClose,
  onSave,
  formData,
  setFormData,
}: EnrollmentModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Add New Enrollment</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4">
          <Input
            id="academicYear"
            label="Academic Year"
            value={formData.academicYear}
            onChange={(v) => setFormData({ ...formData, academicYear: v })}
            placeholder="e.g., 2025-2026"
            required
          />

          <Input
            id="className"
            label="Class"
            value={formData.className}
            onChange={(v) => setFormData({ ...formData, className: v })}
            placeholder="e.g., Class 8"
            required
          />

          <Input
            id="section"
            label="Section"
            value={formData.section}
            onChange={(v) => setFormData({ ...formData, section: v })}
            placeholder="e.g., A"
          />

          <Input
            id="admissionDate"
            label="Admission Date"
            type="date"
            value={formData.admissionDate}
            onChange={(v) => setFormData({ ...formData, admissionDate: v })}
          />

          {/* Dropdowns for Status and Fee Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              value={formData.status}
              onChange={(e) =>
                setFormData({ ...formData, status: e.target.value })
              }
              className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none"
            >
              <option value="Active">Active</option>
              <option value="Promoted">Promoted</option>
              <option value="Graduated">Graduated</option>
              <option value="Transferred">Transferred</option>
              <option value="Dropped Out">Dropped Out</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Fee Status
            </label>
            <select
              value={formData.feeStatus}
              onChange={(e) =>
                setFormData({ ...formData, feeStatus: e.target.value })
              }
              className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none"
            >
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
              <option value="Exempted">Exempted</option>
            </select>
          </div>

          <Input
            id="scholarship"
            label="Scholarship"
            value={formData.scholarship}
            onChange={(v) => setFormData({ ...formData, scholarship: v })}
            placeholder="e.g., Merit Scholarship"
          />
        </div>

        {/* Action buttons */}
        <div className="flex justify-end gap-2 mt-6">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={() => onSave(formData)}
          >
            Save Enrollment
          </Button>
        </div>
      </div>
    </div>
  );
}
