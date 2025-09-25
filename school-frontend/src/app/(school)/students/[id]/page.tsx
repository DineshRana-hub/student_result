import React from "react";
import StudentProfileClient from "@/components/students/profile/StudentProfile";

export const metadata = {
  title: "Student Profile - Admin",
};

interface Props {
  params: { id: string };
}

export default function StudentProfilePage({ params }: Props) {
  // server page: you could fetch server-side here, but we'll let client load mock data
  return (
    <main className="p-6 bg-surface min-h-screen">
      <div className="max-w-6xl mx-auto">
        <StudentProfileClient studentId={params.id} />
      </div>
    </main>
  );
}
