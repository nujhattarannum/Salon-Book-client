import { authClient } from "@/lib/auth-client";

const API_BASE =process.env.NEXT_PUBLIC_API_URL ;

type ApiRequestOptions = RequestInit & {
  requireAuth?: boolean;
};

export async function apiRequest<T>(
  endpoint: string,
  options: ApiRequestOptions = {}
): Promise<T> {
  const { requireAuth = true, ...fetchOptions } = options;

  const headers = new Headers(fetchOptions.headers);

  headers.set("Content-Type", "application/json");

  // Get JWT only when authentication is required
  if (requireAuth) {
    const { data: tokenData, error } = await authClient.token();

    if (error || !tokenData?.token) {
      throw new Error("Authentication required. Please sign in again.");
    }

    headers.set("Authorization", `Bearer ${tokenData.token}`);
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...fetchOptions,
    credentials: "include",
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data as T;
}