'use client';

import React from 'react';

export default function StatsCard({ staff, students }: { staff?: number; students?: number }) {
  return (
    <div className="bg-white rounded-2xl shadow p-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
      <div>
        <div className="text-sm text-muted-foreground">Staff</div>
        <div className="font-semibold text-lg">{staff ?? 0}</div>
      </div>
      <div>
        <div className="text-sm text-muted-foreground">Students</div>
        <div className="font-semibold text-lg">{students ?? 0}</div>
      </div>
    </div>
  );
}
