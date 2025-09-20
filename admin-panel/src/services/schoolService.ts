import api from "@/lib/axios";

type FetchOptions = {
  page?: number;
  pageSize?: number;
  q?: string;
  location?: string;
  status?: string;
};

export async function fetchSchools(opts: FetchOptions = {}) {
  const params: Record<string, string> = {};

  if (opts.page) params.page = String(opts.page);
  if (opts.pageSize) params.pageSize = String(opts.pageSize);
  if (opts.q) params.q = opts.q;
  if (opts.location) params.location = opts.location;
  if (opts.status) params.status = opts.status;

  const { data } = await api.get<{ data: ISchool[]; total: number }>("/schools", {
    params,
  });

  return data;
}

export async function fetchSchoolById(id: string) {
  const { data } = await api.get<ISchool>(`/schools/${id}`);
  return data;
}

/**
 * Verify a school
 */
export async function verifySchool(id: string) {
  const { data } = await api.patch<ISchool>(`/admin/verify/${id}`);
  return data;
}

/**
 * Block a school
 */
export async function blockSchool(id: string) {
  const { data } = await api.patch<ISchool>(`/admin/schools/${id}/block`);
  return data;
}

/**
 * Unblock a school
 */
export async function unblockSchool(id: string) {
  const { data } = await api.patch<ISchool>(`/admin/schools/${id}/unblock`);
  return data;
}
