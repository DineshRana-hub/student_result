import api from "@/lib/axios";


type FetchOptions = {
  page?: number;
  pageSize?: number;
  q?: string;
  className?: string;
  section?: string;
};

export const fetchStudents = async (opts: FetchOptions = {}) => {
  // we call the local API route (which uses mock data)
  const params: Record<string, string> = {};
  if (opts.page) params.page = String(opts.page);
  if (opts.pageSize) params.pageSize = String(opts.pageSize);
  if (opts.q) params.q = opts.q;
  if (opts.className) params.class = opts.className;
  if (opts.section) params.section = opts.section;

  // you can use axios or fetch — here using fetch relative to same origin
  const query = new URLSearchParams(params).toString();
  const res = await fetch(`/api/students?${query}`);
  if (!res.ok) throw new Error("Failed to fetch students");
  return (await res.json()) as { data: IStudent[]; total: number };
};
