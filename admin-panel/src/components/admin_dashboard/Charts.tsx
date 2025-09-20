"use client";
import { PieChart, Pie, LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts";

const studentDistribution = [
  { name: "Springfield High", value: 500 },
  { name: "Greenwood School", value: 300 },
];

const enrollmentGrowth = [
  { year: "2021", students: 3500 },
  { year: "2022", students: 4000 },
  { year: "2023", students: 4500 },
  { year: "2024", students: 5000 },
];

const resultsComparison = [
  { school: "Springfield High", grade: 85 },
  { school: "Greenwood School", grade: 78 },
];

export default function Charts() {
  return (
    <div className="grid grid-cols-3 gap-4 my-6">
      <div className="bg-white rounded-xl shadow p-4">
        <h3 className="font-semibold mb-2">Student Distribution</h3>
        <PieChart width={250} height={250}>
          <Pie data={studentDistribution} dataKey="value" nameKey="name" fill="#82ca9d" label />
        </PieChart>
      </div>

      <div className="bg-white rounded-xl shadow p-4">
        <h3 className="font-semibold mb-2">Enrollment Growth</h3>
        <LineChart width={300} height={250} data={enrollmentGrowth}>
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="students" stroke="#8884d8" />
        </LineChart>
      </div>

      <div className="bg-white rounded-xl shadow p-4">
        <h3 className="font-semibold mb-2">Grades Comparison</h3>
        <BarChart width={300} height={250} data={resultsComparison}>
          <XAxis dataKey="school" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="grade" fill="#82ca9d" />
        </BarChart>
      </div>
    </div>
  );
}
