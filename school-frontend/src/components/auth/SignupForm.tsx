"use client";

import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useState } from "react";
import { signupSchool } from "@/services/authService";
import { verifySchoolOtp } from "@/services/authService";
import OtpModal from "../modal/OtpModal";
import { setSchoolPassword } from "@/services/authService";
import SetPasswordModal from "../modal/SetPassword";
export default function SchoolSignupForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    location: "",
    establishedYear: "",
    principalName: "",
    principalEmail: "",
    principalPhone: "",
    website: "",
  });


  const [otpModalOpen, setOtpModalOpen] = useState(false);
  const [setPassModalOpen, setSetPassModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [otpError, setOtpError] = useState<string | null>(null);

    const isFormValid =
    Object.values({
      name: formData.name,
      email: formData.email,
      phoneNumber: formData.phoneNumber,
      location: formData.location,
      establishedYear: formData.establishedYear,
      principalName: formData.principalName,
      principalEmail: formData.principalEmail,
      principalPhone: formData.principalPhone,
    }).every((val) => val.trim() !== "");

  const handleChange = (id: string, value: string) => {
    setFormData({ ...formData, [id]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

   

    const payload: ISchoolSignupDto = {
      name: formData.name,
      email: formData.email,
     
      phoneNumber: formData.phoneNumber || undefined,
      location: formData.location || undefined,
      establishedYear: formData.establishedYear
        ? new Date(Number(formData.establishedYear), 0, 1)
        : undefined,
      principal:
        formData.principalName ||
        formData.principalEmail ||
        formData.principalPhone
          ? {
              name: formData.principalName,
              email: formData.principalEmail,
              phone: formData.principalPhone || undefined,
            }
          : undefined,
      website: formData.website || undefined,
    };

    try {
      console.log("Signup payload:", payload);
      const res = await signupSchool(payload);
      console.log("Signup success:", res);
       setOtpModalOpen(true);
    } catch (err) {
      console.error("Signup failed:", err);
    }
  };

   const handleVerifyOtp = async (otp: string) => {
    try {
      setLoading(true);
      const res = await verifySchoolOtp(formData.email, otp);
      console.log("OTP verified:", res);
      setOtpModalOpen(false);
        setSetPassModalOpen(true);
      alert("Signup complete ✅ Your account is verified.");
    } catch (err: any) {
      console.error("OTP verification failed:", err);
      setOtpError(err?.message ?? "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  // const handleResendOtp = async () => {
  //   try {
  //     await signupSchool({
  //       ...formData,
  //       password: formData.password,
  //     });
  //     setOtpError(null);
  //     alert("OTP resent to your email.");
  //   } catch (err: any) {
  //     console.error("Resend OTP failed:", err);
  //     setOtpError(err?.message ?? "Could not resend OTP");
  //   }
  // };

   const handleSetPassword = async (newPassword: string) => {
    try {
      setLoading(true);
      await setSchoolPassword(formData.email, newPassword); // call your API
      setSetPassModalOpen(false);
      alert("🎉 Signup complete! Your account is ready.");
    } catch (err: any) {
      console.error("Set password failed:", err);
      alert(err?.message ?? "Failed to set password");
    } finally {
      setLoading(false);
    }
  };



  return (
    <>
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* School Info Section */}
      <div className="p-4 border rounded-lg shadow-sm bg-white">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">
          School Information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            id="name"
            label="School Name"
            value={formData.name}
            onChange={(v) => handleChange("name", v)}
            required
          />
          <Input
            id="email"
            label="School Email"
            type="email"
            value={formData.email}
            onChange={(v) => handleChange("email", v)}
            required
          />
          <Input
            id="phoneNumber"
            label="School Phone Number"
            value={formData.phoneNumber}
            onChange={(v) => handleChange("phoneNumber", v)}
            required
          />
          <Input
            id="location"
            label="Location"
            value={formData.location}
            onChange={(v) => handleChange("location", v)}
            required
          />
          <Input
            id="establishedYear"
            label="Established Year"
            type="number"
            value={formData.establishedYear}
            onChange={(v) => handleChange("establishedYear", v)}
            required
          />
          <Input
            id="website"
            label="Website"
            value={formData.website}
            onChange={(v) => handleChange("website", v)}
          />
        </div>
      </div>

      {/* Principal Info Section */}
      <div className="p-4 border rounded-lg shadow-sm bg-white">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">
          Principal Information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            id="principalName"
            label="Principal Name"
            value={formData.principalName}
            onChange={(v) => handleChange("principalName", v)}
            required
          />
          <Input
            id="principalEmail"
            label="Principal Email"
            type="email"
            value={formData.principalEmail}
            onChange={(v) => handleChange("principalEmail", v)}
            required
          />
          <Input
            id="principalPhone"
            label="Principal Phone"
            value={formData.principalPhone}
            onChange={(v) => handleChange("principalPhone", v)}
            required
          />
        </div>
      </div>

      {/* Security Section */}
     

      <Button type="submit" fullWidth disabled={!isFormValid}>
        Sign Up
      </Button>
    </form>
     <OtpModal
        open={otpModalOpen}
        email={formData.email}
        loading={loading}
        error={otpError}
        onClose={() => setOtpModalOpen(false)}
        onVerify={handleVerifyOtp}
       // onResend={handleResendOtp}
        expiryText="Code expires in 10 minutes"
      />
       <SetPasswordModal
        open={setPassModalOpen}
        loading={loading}
        onClose={() => setSetPassModalOpen(false)}
        onSetPassword={handleSetPassword}
      />
      </>
  );
}
