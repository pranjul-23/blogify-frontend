import { cookies } from "next/headers";
import { serverClient } from "@/shared/api/serverClient";
import { ENDPOINTS } from "@/shared/api/endpoints";

export async function getCurrentUser() {
  const cookieStore = await cookies();
  if (!cookieStore.has("token")) return null;

  try {
    const response = await serverClient(ENDPOINTS.USER.ME, {
      method: "GET",
    });
    return response?.data || null;
  } catch (err) {
    if (err.status === 401) return null;
    throw err;
  }
}
