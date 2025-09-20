

interface Props {
  activities: Activity[];
}

export default function ActivityLog({ activities }: Props) {
  return (
    <div className="bg-white rounded-xl shadow p-4 mt-6">
      <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
      <ul className="space-y-2">
        {activities.map((a) => (
          <li key={a.id} className="text-sm text-gray-700">
            <span className="font-medium">{a.message}</span>
            <span className="text-xs text-gray-500 ml-2">{a.timestamp}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
