import { apiClient } from "@/shared/api/apiClient";
import { ENDPOINTS } from "@/shared/api/endpoints";

export async function signupUser(payload) {
  return apiClient(ENDPOINTS.AUTH.SIGNUP, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function loginUser(payload) {
  return apiClient(ENDPOINTS.AUTH.LOGIN, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function logout() {
  return apiClient(ENDPOINTS.AUTH.LOGOUT, {
    method: "POST",
  });
}
