// app/admin/dashboard/page.tsx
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
  const [user, setUser] = useState<any | null>(null); 
  const [stats, setStats] = useState<any>(null);
  const [schools, setSchools] = useState<any[]>([]);
  const [activities, setActivities] = useState<any[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getSecureAdminData();
        setUser(data); // ✅ store full raw response
        

        const [statsRes, schoolsRes, activitiesRes] = await Promise.all([
          schoolService.getStats(),
          schoolService.getSchools(),
          schoolService.getActivities(),
        ]);

        setStats(statsRes);
        setSchools(schoolsRes);
        setActivities(activitiesRes);
      } catch (err: any) {
        console.error("Dashboard error:", err);
        setError(
          err.response?.data?.message ||
            err.message ||
            "Authentication failed"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [router]);

  

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">
        Welcome, {user?.user?.admin?.name} ({user?.user?.role})
      </h1>
      <StatsCards stats={stats} />
      <SchoolTable schools={schools} />
      <Charts />
      <ActivityLog activities={activities} />
      
    </div>
  );
}
