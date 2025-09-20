"use client";

import Background from "@/components/ui/Background";
import { Card } from "@/components/ui/card";
import SchoolSignupForm from "@/components/auth/SignupForm";
import SchoolIllustration from "@/components/illustration/SchoolIllustration";

export default function SchoolSignupPage() {
  return (
    <div className="relative min-h-screen  flex items-center justify-center bg-gray-50">
      <Background />

      <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8 p-6">
        {/* Illustration Section */}
        <div className="hidden md:flex items-center justify-center">
          <SchoolIllustration />
        </div>

        {/* Signup Card */}
        <Card className="">
          <div className="mr-4 ml-5">
          <div className="text-center mb-6">
            <img src="/logo.png" alt="School Management" className="mx-auto h-12 w-auto" />
            <h1 className="mt-4 text-2xl font-bold text-gray-900">School Registration Form</h1>
          </div>
          </div>
          <div className="m-5">
           <SchoolSignupForm />
           </div>
        </Card>
      </div>
    </div>
  );
}
