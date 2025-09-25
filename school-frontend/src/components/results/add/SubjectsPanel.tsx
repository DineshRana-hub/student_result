// components/results/add/SubjectsPanel.tsx
"use client";

import React, { useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export interface ISubjectItem {
  id: string;
  name: string;
  code: string;
  theoryCode?: string;
  practicalCode?: string;
}

export default function SubjectsPanel({
  subjects,
  onAdd,
  onRemove,
}: {
  subjects: ISubjectItem[];
  onAdd: (s: ISubjectItem) => void;
  onRemove: (code: string) => void;
}) {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [theoryCode, setTheoryCode] = useState("");
  const [practicalCode, setPracticalCode] = useState("");

  const handleAdd = () => {
    if (!name.trim() || !code.trim()) {
      alert("Enter subject name and code");
      return;
    }
    onAdd({
      id: code.toUpperCase(),
      name: name.trim(),
      code: code.trim().toUpperCase(),
      theoryCode: theoryCode.trim() || `${code.trim().toUpperCase()}-T`,
      practicalCode: practicalCode.trim() || `${code.trim().toUpperCase()}-P`,
    });
    setName("");
    setCode("");
    setTheoryCode("");
    setPracticalCode("");
  };

  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <h3 className="mb-3 font-medium">Subjects</h3>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
        <div>
          <label className="block text-sm text-gray-700 mb-1">Subject Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="w-full border rounded px-3 py-2" placeholder="e.g., Mathematics" />
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-1">Subject Code</label>
          <input value={code} onChange={(e) => setCode(e.target.value)} className="w-full border rounded px-3 py-2" placeholder="e.g., MATH" />
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-1">Theory Code</label>
          <input value={theoryCode} onChange={(e) => setTheoryCode(e.target.value)} className="w-full border rounded px-3 py-2" placeholder="MATH-T (optional)" />
        </div>

        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => { setName(""); setCode(""); setTheoryCode(""); setPracticalCode(""); }}>Clear</Button>
          <Button variant="primary" onClick={handleAdd}>Add Subject</Button>
        </div>
      </div>

      {/* added subjects */}
      <div className="mt-4">
        <div className="text-sm text-gray-600 mb-2">Subjects added</div>
        <div className="flex flex-wrap gap-2">
          {subjects.map((s) => (
            <div key={s.code} className="flex items-center gap-2 bg-gray-50 border rounded-full px-3 py-1">
              <div className="text-sm font-medium">{s.name} <span className="text-xs text-gray-500 ml-2">({s.code})</span></div>
              <button onClick={() => onRemove(s.code)} className="text-red-600 text-sm">Remove</button>
            </div>
          ))}
          {subjects.length === 0 && <div className="text-sm text-gray-500">No subjects yet.</div>}
        </div>
      </div>
    </div>
  );
}
