// shared/api/apiClient.js

import { config } from "@/config";
import { ApiError } from "./api-error";

export async function apiClient(url, options = {}) {
  const isFormData = options.body instanceof FormData;

  const headers = {
    ...(isFormData ? {} : { "Content-Type": "application/json" }),
    ...options.headers,
  };

  let response;

  try {
    response = await fetch(`${config.apiBaseUrl}${url}`, {
      credentials: "include",
      ...options,
      headers,
    });
  } catch (error) {
    throw new ApiError(
      0,
      error?.message || "Network error. Unable to reach server.",
      null,
      null,
    );
  }

  const rawText = await response.text();
  let data = null;

  if (rawText) {
    try {
      data = JSON.parse(rawText);
    } catch {
      data = rawText; // Keep raw text/HTML fallback if response wasn't JSON
    }
  }

  if (response.status === 401) {
    if (typeof window !== "undefined") {
      // Client-side: force full reload to "/" so stale Navbar/user state resets
      if (window.location.pathname !== "/") {
        window.location.replace("/");
      }
    }
  }

  if (!response.ok) {
    const errorMessage =
      data?.message ||
      (typeof data?.error === "string" ? data.error : null) ||
      data?.errors?.file?.[0] ||
      (typeof data?.errors === "string" ? data.errors : null) ||
      (typeof data === "string" && data.length < 200 ? data : null) ||
      response.statusText ||
      "Something went wrong.";

    throw new ApiError(
      response.status,
      errorMessage,
      data?.errors || null,
      data,
    );
  }

  return data;
}
