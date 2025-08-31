"use client";

import { StatCard } from "@/components/ui/statCard";
import { PerformanceLineChart } from "@/components/charts/PerformanceLineChart";
import { AttendanceBarChart } from "@/components/charts/AttendanceBarChart";
import { RecentActivity } from "@/components/sections/RecentActivity";
import { stats, performanceData, attendanceData, activities } from "@/data/mock";

export default function DashboardPage() {
  return (
    <>
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s) => (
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
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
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
