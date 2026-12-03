import { apiClient } from "@/shared/api/apiClient";
import { ENDPOINTS } from "@/shared/api/endpoints";

export function getCurrentUser(options = {}) {
  return apiClient(ENDPOINTS.USER.ME, {
    method: "GET",
    ...options,
  });
}

export function getUserById(id, options = {}) {
  return apiClient(`${ENDPOINTS.USER.USER_BY_ID(id)}`, {
    method: "GET",
    ...options,
  });
}
