'use client';

import React from 'react';
import { Download } from 'lucide-react';

export default function DocumentCard({
  document,
}: {
  document: NonNullable<ISchool['documents']>[number]; // ensures document exists
}) {
  if (!document || !document.fileUrl) return null; // guard against undefined

  const fileName = document.fileUrl.split('/').pop() || 'Document';
  const uploadedAt = document.uploadedAt
    ? new Date(document.uploadedAt).toLocaleDateString()
    : 'Unknown date';

  return (
    <div className="flex items-center justify-between p-3 border rounded-xl bg-gray-50">
      <div className="flex flex-col">
        <span className="font-medium">{fileName}</span>
        <span className="text-xs text-muted-foreground">Uploaded: {uploadedAt}</span>
      </div>
      <a
        href={document.fileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:text-blue-800"
      >
        <Download size={18} />
      </a>
    </div>
  );
}
