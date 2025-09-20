"use client";

import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useState } from "react";

export default function SchoolSignupForm() {
  const [formData, setFormData] = useState({
    schoolName: "",
    email: "",
    password: "",
    phone: "",
    location: "",
    year: "",
    principalName: "",
    principalEmail: "",
    staffCount: "",
    studentCount: "",
    website: "",
  });

  const handleChange = (id: string, value: string) => {
    setFormData({ ...formData, [id]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    // TODO: Call API here
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 gap-4">
      {/* Two-column grid layout */}
      <div className="grid  grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          id="schoolName"
          label="School Name"
          value={formData.schoolName}
          onChange={(v) => handleChange("schoolName", v)}
        />
        <Input
          id="email"
          label="Email"
          type="email"
          value={formData.email}
          onChange={(v) => handleChange("email", v)}
        />

        <Input
          id="password"
          label="Password"
          type="password"
          value={formData.password}
          onChange={(v) => handleChange("password", v)}
        />
        <Input
          id="phone"
          label="Phone Number"
          value={formData.phone}
          onChange={(v) => handleChange("phone", v)}
        />

        <Input
          id="location"
          label="Location"
          value={formData.location}
          onChange={(v) => handleChange("location", v)}
        />
        <Input
          id="year"
          label="Established Year"
          type="number"
          value={formData.year}
          onChange={(v) => handleChange("year", v)}
        />

        <Input
          id="principalName"
          label="Principal Name"
          value={formData.principalName}
          onChange={(v) => handleChange("principalName", v)}
        />
        <Input
          id="principalEmail"
          label="Principal Email"
          type="email"
          value={formData.principalEmail}
          onChange={(v) => handleChange("principalEmail", v)}
        />

        <Input
          id="staffCount"
          label="Staff Count"
          type="number"
          value={formData.staffCount}
          onChange={(v) => handleChange("staffCount", v)}
        />
        <Input
          id="studentCount"
          label="Student Count"
          type="number"
          value={formData.studentCount}
          onChange={(v) => handleChange("studentCount", v)}
        />

        <Input
          id="website"
          label="Website"
          value={formData.website}
          onChange={(v) => handleChange("website", v)}
        />
      </div>

      {/* Full width button */}
      <Button type="submit" fullWidth>
        Sign Up
      </Button>
    </form>
  );
}
