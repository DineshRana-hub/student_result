import React from "react";
import StudentListClient from "@/components/students/StudentListClient";

export const metadata = {
  title: "Students - Admin",
};

export default function StudentsPage() {
  return (
    <main className="p-6 bg-surface min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold">Students</h1>
            <p className="text-sm text-muted-foreground">
              Manage student records, enrollment, and status.
            </p>
          </div>
        </header>

        <section>
          <StudentListClient />
        </section>
      </div>
    </main>
  );
}
