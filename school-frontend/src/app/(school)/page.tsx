"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { StatCard } from "@/components/ui/statCard";
import { PerformanceLineChart } from "@/components/charts/PerformanceLineChart";
import { AttendanceBarChart } from "@/components/charts/AttendanceBarChart";
import { RecentActivity } from "@/components/sections/RecentActivity";

import { getSecureData } from "@/services/authService";

export default function DashboardPage() {
  const router = useRouter();

  const [user, setUser] = useState<any | null>(null);
  const [stats, setStats] = useState<any[]>([]);
  const [performanceData, setPerformanceData] = useState<any[]>([]);
  const [attendanceData, setAttendanceData] = useState<any[]>([]);
  const [activities, setActivities] = useState<any[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const secureData = await getSecureData();

        if (!secureData?.user) {
          router.push("/signin");
          return;
        }

        // ✅ Save logged-in user
        setUser(secureData.user);
   console.log(secureData.user);
       
        setStats(secureData.stats || []);
        setPerformanceData(secureData.performance || []);
        setAttendanceData(secureData.attendance || []);
        setActivities(secureData.activities || []);
      } catch (err: any) {
        console.error("Dashboard error:", err);
        setError(
          err.response?.data?.message ||
            err.message ||
            "Authentication failed"
        );
        router.push("/signin");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [router]);

  if (loading) return <p className="text-center py-8">Loading...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">
        Welcome, {user?.school?.name} ({user?.role})
      </h1>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s: any) => (
          <StatCard
            key={s.label}
            label={s.label}
            value={s.value}
            trend={s.trend}
            icon={s.icon}
          />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">
        <div className="lg:col-span-2">
          <PerformanceLineChart data={performanceData} />
        </div>
        <div className="lg:col-span-1">
          <AttendanceBarChart data={attendanceData} />
        </div>
      </div>

      {/* Recent Activity */}
      <RecentActivity items={activities} />
    </>
  );
}
