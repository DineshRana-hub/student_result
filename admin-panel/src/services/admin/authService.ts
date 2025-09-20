// services/admin/authService.ts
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
  
  // Set the token in a cookie for subsequent requests
  if (typeof window !== "undefined") {
    document.cookie = `token=${data.token}; path=/; max-age=86400; ${process.env.NODE_ENV === 'production' ? 'secure;' : ''}`;
  }
  
  return data;
};

export const getSecureAdminData = async () => {
  const { data } = await api.get("/admin/secure");
  return data;
};

// Helper function to get token from cookie
export const getTokenFromCookie = (): string | null => {
  if (typeof window === "undefined") return null;

  const cookies = document.cookie.split("; ");
  const tokenCookie = cookies.find((row) => row.startsWith("token="));

  return tokenCookie ? tokenCookie.split("=")[1] : null;
};