"use client";


import { Card, CardContent } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";


export function PerformanceLineChart({ data }: { data: { month: string; avg: number }[] }) {
return (
<Card className="h-[320px] shadow-sm">
<CardContent className="h-full">
<h3 className="text-lg font-semibold mb-4">Student Performance</h3>
<ResponsiveContainer width="100%" height="80%">
<LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
<CartesianGrid strokeDasharray="3 3" />
<XAxis dataKey="month" />
<YAxis domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
<Tooltip formatter={(v: number) => `${v}%`} />
<Line type="monotone" dataKey="avg" stroke="#2563eb" strokeWidth={2} dot={false} />
</LineChart>
</ResponsiveContainer>
</CardContent>
</Card>
);
}