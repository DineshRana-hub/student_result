import React from "react";
import TeacherProfileClient from "./TeacherProfileClient";

interface Props { params: { id: string } }

export default function TeacherPage({ params }: Props) {
  return (
    <main className="p-6 bg-surface min-h-screen">
      <div className="max-w-5xl mx-auto">
        <TeacherProfileClient teacherId={params.id} />
      </div>
    </main>
  );
}
