import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { dummyStudents } from "@/data/dummyStudents";

// simple paginated endpoint: /api/admin/students?page=1&pageSize=10&class=Class%201&section=A&q=john
export function GET(req: NextRequest) {
  const url = new URL(req.url);
  const page = parseInt(url.searchParams.get("page") || "1", 10);
  const pageSize = parseInt(url.searchParams.get("pageSize") || "10", 10);
  const q = (url.searchParams.get("q") || "").toLowerCase();
  const className = url.searchParams.get("class") || "all";
  const section = url.searchParams.get("section") || "all";

  let filtered = dummyStudents.slice();

  if (q) {
    filtered = filtered.filter(
      (s) =>
        s.firstName.toLowerCase().includes(q) ||
        (s.lastName || "").toLowerCase().includes(q) ||
        (s.studentId || "").toLowerCase().includes(q) ||
        (s.guardianName || "").toLowerCase().includes(q)
    );
  }

  if (className !== "all") filtered = filtered.filter((s) => s.className === className);
  if (section !== "all") filtered = filtered.filter((s) => s.section === section);

  const total = filtered.length;
  const start = (page - 1) * pageSize;
  const pageData = filtered.slice(start, start + pageSize);

  return NextResponse.json({ data: pageData, total });
}
