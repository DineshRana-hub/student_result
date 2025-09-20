'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import {
  fetchSchoolById,
  verifySchool,
  blockSchool,
  unblockSchool,
} from '@/services/schoolService';
import { mapSchoolResponse } from '@/utils/mapSchool';

import SchoolDetailCard from '@/components/school/SchoolDetailCard';
import PrincipalCard from '@/components/school/PrincipalCard';
import StatsCard from '@/components/school/StatsCard';
import DocumentCard from '@/components/school/DocumentCard';
import StatusBadge from '@/components/school/StatusBadge';
import { Ban, Unlock } from 'lucide-react';

export default function SchoolDetailPage() {
  const params = useParams();
  const id = params?.id as string;

  const [school, setSchool] = useState<ISchool | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  
  useEffect(() => {
    const loadSchool = async () => {
      try {
        setLoading(true);
        const data = await fetchSchoolById(id);
        setSchool(mapSchoolResponse(data));
      } catch (err) {
        console.error('Failed to fetch school:', err);
      } finally {
        setLoading(false);
      }
    };
    if (id) loadSchool();
  }, [id]);

  if (loading) return <div className="p-8 text-center">Loading…</div>;
  if (!school) return <div className="p-8 text-center text-red-500">School not found.</div>;

  // Handlers
  const handleVerify = async () => {
    if (!school) return;
    try {
      setActionLoading(true);
      await verifySchool(school._id);
      setSchool({ ...school, status: 'verified', isVerified: true });
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  };

  const handleBlockToggle = async () => {
    if (!school) return;
    try {
      setActionLoading(true);
      if (school.status === 'blocked') {
        await unblockSchool(school._id);
        setSchool({ ...school, status: 'verified', isDeleted: false });
      } else {
        await blockSchool(school._id);
        setSchool({ ...school, status: 'blocked', isDeleted: true });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <main className="p-6 bg-surface min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <header className="mb-4">
          <h1 className="text-3xl font-semibold">School Details</h1>
          <p className="text-sm text-muted-foreground">View and manage school information.</p>
        </header>

        {/* School Detail Card */}
        <SchoolDetailCard school={school} />

        {/* Principal Info */}
        {school.principal && <PrincipalCard principal={school.principal} />}

        {/* Stats */}
        <StatsCard staff={school.staffCount} students={school.studentCount} />

        {/* Website */}
        {school.website && (
          <div className="bg-white rounded-2xl shadow p-4">
            <h3 className="font-medium mb-2">Website</h3>
            <a href={school.website} target="_blank" className="text-blue-600 hover:underline">
              {school.website}
            </a>
          </div>
        )}

        {/* Documents */}
        {(school.documents ?? []).length > 0 && (
          <div className="bg-white rounded-2xl shadow p-4 space-y-2">
            <h3 className="font-medium mb-2">Uploaded Documents</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {(school.documents ?? []).map((doc, i) => (
                <DocumentCard key={i} document={doc} />
              ))}
            </div>
          </div>
        )}

        {/* Status & Actions */}
        <div className="bg-white rounded-2xl shadow p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <StatusBadge status={school.status} />

            {school.status === 'pending' && (
              <button
                onClick={handleVerify}
                disabled={actionLoading}
                className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 text-sm font-medium"
              >
                Verify
              </button>
            )}

            {school.status === 'verified' && (
              <button
                onClick={handleBlockToggle}
                disabled={actionLoading}
                className="flex items-center gap-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 text-sm font-medium"
              >
                <Ban size={16} />
                Block
              </button>
            )}

            {school.status === 'blocked' && (
              <button
                onClick={handleBlockToggle}
                disabled={actionLoading}
                className="flex items-center gap-1 px-4 py-2 bg-red-100 text-red-700 rounded-xl hover:bg-red-200 text-sm font-medium"
              >
                <Unlock size={16} />
                Unblock
              </button>
            )}
          </div>

          {/* Timestamps */}
          <div className="text-sm text-muted-foreground space-y-1">
            <div>Created At: {school.createdAt}</div>
            <div>Updated At: {school.updatedAt}</div>
          </div>
        </div>
      </div>
    </main>
  );
}
