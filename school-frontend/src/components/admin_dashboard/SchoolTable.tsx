

interface Props {
  schools: School[];
}

export default function SchoolTable({ schools }: Props) {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <h3 className="text-lg font-semibold mb-4">Registered Schools</h3>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left border-b">
            <th className="p-2">School Name</th>
            <th className="p-2">Location</th>
            <th className="p-2">Principal</th>
            <th className="p-2">Students</th>
            <th className="p-2">Status</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {schools.map((s) => (
            <tr key={s.id} className="border-b hover:bg-gray-50">
              <td className="p-2">{s.name}</td>
              <td className="p-2">{s.location}</td>
              <td className="p-2">{s.principal}</td>
              <td className="p-2">{s.students}</td>
              <td className="p-2">{s.status}</td>
              <td className="p-2 text-blue-600 cursor-pointer">Edit</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
