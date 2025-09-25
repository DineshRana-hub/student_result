"use client";

import React from "react";
import ResultsManagement from "@/components/results/ResultsManagement";

export default function ResultsPage() {
  return (
    <main className="p-6 bg-surface min-h-screen">
      <div className="max-w-7xl mx-auto">
        <ResultsManagement />
      </div>
    </main>
  );
}
