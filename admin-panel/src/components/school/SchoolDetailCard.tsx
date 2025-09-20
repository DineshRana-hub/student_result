'use client';

import React from 'react';


export default function SchoolDetailCard({ school }: { school: ISchool }) {
  return (
    <div className="bg-white rounded-2xl shadow p-6 flex flex-col sm:flex-row items-center gap-6">
      {/* <img
        src={school.logoUrl ?? '/images/school-placeholder.png'}
        alt={school.name}
        className="w-28 h-28 object-cover rounded-xl border"
      /> */}
      <div className="flex-1 space-y-1">
        <h2 className="text-2xl font-semibold">{school.name}</h2>
        <div className="text-sm text-muted-foreground">{school.email ?? '-'}</div>
        <div className="text-sm text-muted-foreground">{school.phoneNumber ?? '-'}</div>
        <div className="text-sm text-muted-foreground">{school.location ?? '-'}</div>
        <div className="text-sm text-muted-foreground">
          Established: {school.establishedYear ? new Date(school.establishedYear).getFullYear() : '-'}
        </div>
      </div>
    </div>
  );
}
