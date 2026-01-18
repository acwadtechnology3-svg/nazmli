const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

interface ApiResponse<T = unknown> {
  data?: T;
  error?: string;
  details?: Array<{ message: string; path: string[] }>;
}

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const token = localStorage.getItem("auth_token");

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      return { error: data.error || "Something went wrong", details: data.details };
    }

    return { data };
  } catch {
    return { error: "Network error. Please try again." };
  }
}

// Auth types
export interface User {
  id: string;
  email: string;
  companyName: string;
  phone?: string;
  countryCode?: string;
  subdomain?: string;
  isVerified?: boolean;
  createdAt?: string;
}

export interface AuthResponse {
  message: string;
  user: User;
  token: string;
}

export interface RegisterData {
  email: string;
  password: string;
  companyName: string;
  phone?: string;
  countryCode?: string;
  subdomain?: string;
}

export interface LoginData {
  email: string;
  password: string;
  rememberMe?: boolean;
}

// Auth API functions
export const authApi = {
  register: (data: RegisterData) =>
    apiRequest<AuthResponse>("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  login: (data: LoginData) =>
    apiRequest<AuthResponse>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  logout: () =>
    apiRequest<{ message: string }>("/api/auth/logout", {
      method: "POST",
    }),

  getMe: () => apiRequest<{ user: User }>("/api/auth/me"),
};

// Token management
export const setAuthToken = (token: string) => {
  localStorage.setItem("auth_token", token);
};

export const removeAuthToken = () => {
  localStorage.removeItem("auth_token");
};

export const getAuthToken = () => {
  return localStorage.getItem("auth_token");
};
