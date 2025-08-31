import { Card, CardContent } from "@/components/ui/card";


export function RecentActivity({ items }: { items: { id: string; time: string; text: string }[] }) {
return (
<Card className="shadow-sm">
<CardContent>
<h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
<ul className="space-y-3">
{items.map((i) => (
<li key={i.id} className="flex items-start gap-3">
<span className="mt-1 h-2.5 w-2.5 rounded-full bg-blue-500" />
<div>
<p className="text-sm text-gray-900">{i.text}</p>
<p className="text-xs text-gray-500">{i.time}</p>
</div>
</li>
))}
</ul>
</CardContent>
</Card>
);
}