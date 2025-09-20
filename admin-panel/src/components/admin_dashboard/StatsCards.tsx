interface Props {
  stats: {
    totalSchools: number;
    totalPrincipals: number;
    totalTeachers: number;
    totalStudents: number;
  };
}

export default function StatsCards({ stats }: Props) {
  const items = [
    { label: "Total Schools", value: stats?.totalSchools },
    { label: "Total Principals", value: stats?.totalPrincipals },
    { label: "Total Teachers", value: stats?.totalTeachers },
    { label: "Total Students", value: stats?.totalStudents },
  ];

  return (
    <div className="grid grid-cols-4 gap-4 my-6">
      {items.map((item) => (
        <div
          key={item.label}
          className="bg-white shadow rounded-xl p-4 text-center"
        >
          <h3 className="text-lg font-semibold">{item.label}</h3>
          <p className="text-2xl font-bold">{item.value}</p>
        </div>
      ))}
    </div>
  );
}
