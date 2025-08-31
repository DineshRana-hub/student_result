"use client";

import StatsCards from "@/components/admin_dashboard/StatsCards";
import SchoolTable from "@/components/admin_dashboard/SchoolTable";
import Charts from "@/components/admin_dashboard/Charts";
import ActivityLog from "@/components/admin_dashboard/ActivityLog";
import { schoolService } from "@/services/admin/schoolService";
import { getSecureAdminData } from "@/services/admin/authService";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState<any>(null);
  const [schools, setSchools] = useState<any[]>([]);
  const [activities, setActivities] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getSecureAdminData();
        setUser(data);

        // fetch other data client-side
        const [statsRes, schoolsRes, activitiesRes] = await Promise.all([
          schoolService.getStats(),
          schoolService.getSchools(),
          schoolService.getActivities(),
        ]);

        setStats(statsRes);
        setSchools(schoolsRes);
        setActivities(activitiesRes);
      } catch (err) {
        router.push("/auth/signin");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [router]);

  if (loading) return <p>Loading...</p>;

  return (
    <>
    <h1>{user.role} {user.admin.email} {user.admin.name}</h1>
      <StatsCards stats={stats} />
      <SchoolTable schools={schools} />
      <Charts />
      <ActivityLog activities={activities} />
    </>
  );
}
