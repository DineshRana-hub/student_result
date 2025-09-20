'use client';

import React from 'react';

type Props = {
  value: string;
  onSearch: (v: string) => void;
  locationValue: string;
  onLocationChange: (v: string) => void;
  statusValue: 'all' | 'verified' | 'pending' | 'blocked';
  onStatusChange: (v: any) => void;
  onToggleView: () => void;
  view: 'table' | 'card';
};

export default function SearchFilters({ value, onSearch, locationValue, onLocationChange, statusValue, onStatusChange, onToggleView, view }: Props) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 w-full items-center">
      <div className="flex-1 flex gap-2">
        <input
          value={value}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search by school name, principal or email..."
          className="w-full rounded-md border px-3 py-2 shadow-sm"
        />
        <button onClick={onToggleView} className="px-3 py-2 rounded-md border">
          {view === 'table' ? 'Cards' : 'Table'}
        </button>
      </div>

      <div className="flex gap-2">
        <select value={locationValue} onChange={(e) => onLocationChange(e.target.value)} className="rounded-md border px-3 py-2">
          <option value="all">All Locations</option>
          <option value="Kathmandu">Kathmandu</option>
          <option value="Lalitpur">Lalitpur</option>
          <option value="Bhaktapur">Bhaktapur</option>
        </select>

        <select value={statusValue} onChange={(e) => onStatusChange(e.target.value)} className="rounded-md border px-3 py-2">
          <option value="all">All Status</option>
          <option value="verified">Verified</option>
          <option value="pending">Pending</option>
          <option value="blocked">Blocked</option>
        </select>
      </div>
    </div>
  );
}