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
  const { data } = await api.post<LoginResponse>("/schools/login", payload);
  
  // Set the token in a cookie for subsequent requests
  if (typeof window !== "undefined") {
    document.cookie = `token=${data.token}; path=/; max-age=86400; ${process.env.NODE_ENV === 'production' ? 'secure;' : ''}`;
  }
  
  return data;
};

export const getSecureData = async () => {
  const { data } = await api.get("/schools/secure");
  return data;
};

// Helper function to get token from cookie
export const getTokenFromCookie = (): string | null => {
  if (typeof window === "undefined") return null;

  const cookies = document.cookie.split("; ");
  const tokenCookie = cookies.find((row) => row.startsWith("token="));

  return tokenCookie ? tokenCookie.split("=")[1] : null;
};


export const signupSchool = async (payload: ISchoolSignupDto) => {
  const { data } = await api.post("/schools?action=signup", payload);
  return data; // { message, schoolId }
};

export const verifySchoolOtp = async (email: string, otp: string) => {
  const { data } = await api.post("/schools?action=verify-otp", { email, otp });
  return data; // { message, school }
};

// ✅ Set password (step 3)
export const setSchoolPassword = async (email: string, password: string) => {
  const { data } = await api.post("/schools?action=set-password", {
    email,
    password,
  });
  return data; // { message, school }
};

// ✅ Forgot password (request OTP again)
export const forgotPassword = async (email: string) => {
  const { data } = await api.post("/school?action=forgot-password", { email });
  return data;
};

// ✅ Change password (logged-in)
export const changePassword = async (
  oldPassword: string,
  newPassword: string
) => {
  const { data } = await api.post("/school?action=change-password", {
    oldPassword,
    newPassword,
  });
  return data;
};

// ✅ Example secure endpoint

