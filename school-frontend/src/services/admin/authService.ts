import api from "@/lib/axios";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  role: string;
 }

export const login = async (payload: LoginPayload): Promise<LoginResponse> => {
  const { data } = await api.post<LoginResponse>("/admin/login", payload);
  return data;
};

export const getSecureAdminData = async () => {
  const { data } = await api.get("/admin/secure"); 
  return data;
};