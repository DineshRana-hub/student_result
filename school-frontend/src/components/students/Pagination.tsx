"use client";

import React from "react";

export default function Pagination({
  page,
  total,
  pageSize,
  onPageChange,
}: {
  page: number;
  total: number;
  pageSize: number;
  onPageChange: (p: number) => void;
}) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).slice(0, 10); // simple page list

  return (
    <div className="flex items-center justify-between">
      <div className="text-sm text-muted-foreground">
        Showing {(page - 1) * pageSize + 1} - {Math.min(page * pageSize, total)} of {total}
      </div>

      <div className="inline-flex items-center gap-2">
        <button
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page === 1}
          className="px-3 py-1 rounded-md border disabled:opacity-50"
        >
          Prev
        </button>

        <div className="px-3 py-1 rounded-md border">{page} / {totalPages}</div>

        <button
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          disabled={page === totalPages}
          className="px-3 py-1 rounded-md border disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
