"use client";

import React from "react";
import Input from "../ui/Input";
import FormCard from "../ui/FormCard";
import { Phone, Mail, Briefcase, Users } from "lucide-react";

export default function GuardianInfoForm({
  form,
  setForm,
}: {
  form: any;
  setForm: (f: any) => void;
}) {
  return (
    <FormCard title="Guardian Information" icon={<Users className="w-5 h-5" />}>
      <div className="space-y-4">
        <Input
          id="guardianName"
          label="Guardian Name"
          value={form.guardianName}
          onChange={(v) => setForm({ ...form, guardianName: v })}
          placeholder="Enter guardian name"
        />
        <Input
          id="guardianRelation"
          label="Relation"
          value={form.guardianRelation}
          onChange={(v) => setForm({ ...form, guardianRelation: v })}
          placeholder="Father, Mother, etc."
        />
        <Input
          id="guardianPhone"
          type="tel"
          label="Phone"
          value={form.guardianPhone}
          onChange={(v) => setForm({ ...form, guardianPhone: v })}
          placeholder="e.g. +977 98xxxxxx"
        />
        <Input
          id="guardianEmail"
          type="email"
          label="Email"
          value={form.guardianEmail}
          onChange={(v) => setForm({ ...form, guardianEmail: v })}
          placeholder="guardian@email.com"
        />
        <Input
          id="guardianOccupation"
          label="Occupation"
          value={form.guardianOccupation}
          onChange={(v) => setForm({ ...form, guardianOccupation: v })}
          placeholder="Enter occupation"
        />
      </div>
    </FormCard>
  );
}
