import { Card, CardContent } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import React from "react";


export function StatCard({ label, value, trend, icon: Icon }: { label: string; value: string; trend?: number; icon: React.ElementType; }) {
const positive = (trend ?? 0) >= 0;
return (
<Card className="shadow-sm">
<CardContent className="p-4">
<div className="flex items-center justify-between">
<div className="space-y-1">
<p className="text-sm text-gray-500">{label}</p>
<p className="text-2xl font-semibold">{value}</p>
{trend !== undefined && (
<div className={`flex items-center gap-1 text-sm ${positive ? "text-green-600" : "text-red-600"}`}>
{positive ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
<span>{Math.abs(trend)}% {positive ? "up" : "down"}</span>
</div>
)}
</div>
<div className="p-3 rounded-xl bg-gray-100 text-blue-600">
<Icon className="h-6 w-6" />
</div>
</div>
</CardContent>
</Card>
);
}