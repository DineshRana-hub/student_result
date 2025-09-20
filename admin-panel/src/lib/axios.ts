// lib/axios.ts
import axios from "axios";
import { getTokenFromCookie } from "@/services/admin/authService";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true, // This ensures cookies are sent with requests
});

// Attach token from cookie instead of localStorage
api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = getTokenFromCookie();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Add response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear the token cookie on 401 errors
      if (typeof window !== "undefined") {
        document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT;";
      }
      // Redirect to login page
      window.location.href = "/signin";
    }
    return Promise.reject(error);
  }
);

export default api;