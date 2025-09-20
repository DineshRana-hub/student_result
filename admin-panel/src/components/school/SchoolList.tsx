'use client';

import React, { useEffect, useState } from 'react';

import { fetchSchools } from '@/services/schoolService';
import SearchFilters from './SearchFilter';
import SchoolTable from './SchoolTable';

import { mapSchoolResponse } from '@/utils/mapSchool';

export default function SchoolListClient() {
  const [schools, setSchools] = useState<ISchool[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(8);
  const [total, setTotal] = useState(0);
  const [query, setQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState<'all' | ISchool['status']>('all');
  const [view, setView] = useState<'table' | 'card'>('table');

  const load = async () => {
  setLoading(true);
  try {
    const res = await fetchSchools({
      page,
      pageSize,
      q: query,
      location: locationFilter,
      status: statusFilter,
    });

    const mapped = res.data.map(mapSchoolResponse); // 🔥 map backend → ISchool
    setSchools(mapped);

    console.log("API raw:", res.data);
    console.log("Mapped:", mapped);

    setTotal(res.total);
  } catch (err) {
    console.error(err);
  } finally {
    setLoading(false);
  }
};


  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, pageSize, query, locationFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(total / pageSize));



  

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <SearchFilters
          value={query}
          onSearch={(v:any) => { setPage(1); setQuery(v); }}
          locationValue={locationFilter}
          onLocationChange={(v:any) => { setPage(1); setLocationFilter(v); }}
          statusValue={statusFilter}
          onStatusChange={(v:any) => { setPage(1); setStatusFilter(v); }}
          onToggleView={() => setView(view === 'table' ? 'card' : 'table')}
          view={view}
        />
      </div>

        <div>
        {loading ? (
          <div className="p-8 text-center">Loading…</div>
        ) : (
          <>
            <SchoolTable schools={schools} />

            {/* Pagination */}
            <div className="flex items-center justify-between mt-4">
              <div className="text-sm text-muted-foreground">
                Showing {schools.length} of {total} schools
              </div>
              <div className="inline-flex items-center gap-2">
                <button
                  className="px-3 py-1 rounded-md border disabled:opacity-50"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                >
                  Prev
                </button>
                <div className="px-3 py-1 rounded-md border">
                  {page} / {totalPages}
                </div>
                <button
                  className="px-3 py-1 rounded-md border disabled:opacity-50"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}