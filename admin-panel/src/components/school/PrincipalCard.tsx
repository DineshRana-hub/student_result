'use client';

import React from 'react';

export default function PrincipalCard({ principal }: { principal: { name: string; email?: string; phone?: string } }) {
  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <h3 className="font-medium mb-2">Principal</h3>
      <div className="text-sm text-muted-foreground">Name: {principal.name}</div>
      {principal.email && <div className="text-sm text-muted-foreground">Email: {principal.email}</div>}
      {principal.phone && <div className="text-sm text-muted-foreground">Phone: {principal.phone}</div>}
    </div>
  );
}
