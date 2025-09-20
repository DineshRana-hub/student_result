"use client"
import React from 'react';
import dynamic from 'next/dynamic';

// Load client component dynamically so server page stays fast
const SchoolListClient = dynamic(() => import('@/components/school/SchoolList'), { ssr: false });



export default function SchoolsPage() {
  return (
    <main className="p-6 bg-surface min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-semibold">All Schools</h1>
          <p className="text-sm text-muted-foreground">Manage registered schools, verify records and perform actions.</p>
        </header>

        <section>
          <SchoolListClient />
        </section>
      </div>
    </main>
  );
}