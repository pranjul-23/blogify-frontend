import { apiClient } from "@/shared/api/apiClient";
import { ENDPOINTS } from "@/shared/api/endpoints";

export function uploadFile(formData) {
  return apiClient(ENDPOINTS.UPLOAD, {
    method: "POST",
    body: formData,
  });
}
