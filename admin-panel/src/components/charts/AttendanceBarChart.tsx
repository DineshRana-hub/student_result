"use client";


import { Card, CardContent } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";


export function AttendanceBarChart({ data }: { data: { day: string; rate: number }[] }) {
return (
<Card className="h-[320px] shadow-sm">
<CardContent className="h-full">
<h3 className="text-lg font-semibold mb-4">Attendance Overview</h3>
<ResponsiveContainer width="100%" height="80%">
<BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
<CartesianGrid strokeDasharray="3 3" />
<XAxis dataKey="day" />
<YAxis domain={[0, 100]} tickFormatter={(v:any) => `${v}%`} />
<Tooltip formatter={(v: number) => `${v}%`} />
<Bar dataKey="rate" fill="#22c55e" radius={[6, 6, 0, 0]} />
</BarChart>
</ResponsiveContainer>
</CardContent>
</Card>
);
}