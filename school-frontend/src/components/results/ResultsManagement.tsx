"use client";

import React, { useEffect, useMemo, useState } from "react";
import FiltersBar from "./FiltersBar";
import ResultsTable, { IStudentResult } from "./ResultTable";
import AddResultModal from "./AddResultModal";
import { fetchResultsMock, IResultQuery } from "@/services/resultService";
import { Plus } from "lucide-react";

export default function ResultsManagement() {
  const [query, setQuery] = useState<IResultQuery>({
    academicYear: "2024/2025",
    className: "Class 6",
    section: "A",
    examType: "Midterm",
    search: "",
    page: 1,
    pageSize: 10,
  });

  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<IStudentResult[]>([]);
  const [total, setTotal] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetchResultsMock(query);
      setResults(res.items);
      setTotal(res.total);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const subjectColumns = useMemo(() => {
    const subjects = new Set<string>();
    results.forEach((r) => r.subjects.forEach((s:any) => subjects.add(s.name)));
    return Array.from(subjects);
  }, [results]);

  const handleAddResult = (newResult: IStudentResult) => {
    // in real app: call API then refresh; here we just prepend and recalc
    setResults((prev) => [newResult, ...prev]);
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Results Management</h1>
          <p className="text-sm text-muted-foreground">Manage and publish student exam results.</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
          >
            <Plus className="w-4 h-4" /> Add Result
          </button>
        </div>
      </header>

      <FiltersBar value={query} onChange={(q:any) => setQuery({ ...query, ...q, page: 1 })} />

      <div className="bg-white rounded-2xl shadow p-4">
        <ResultsTable
          loading={loading}
          items={results}
          subjectColumns={subjectColumns}
          page={query.page!}
          pageSize={query.pageSize!}
          total={total}
          onPageChange={(p:any) => setQuery({ ...query, page: p })}
          onRefresh={load}
        />
      </div>

      <AddResultModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleAddResult}
      />
    </div>
  );
}
