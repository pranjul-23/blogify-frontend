import { serverClient } from "@/shared/api/serverClient";
import { ENDPOINTS } from "@/shared/api/endpoints";

export function getMyBlogs(options = {}) {
  return serverClient(`${ENDPOINTS.BLOGS.MY_BLOGS}`, {
    method: "GET",
    ...options,
  });
}

export function getAllBlogs() {
  return serverClient(ENDPOINTS.BLOGS.ALL_BLOGS, {
    cache: "no-store",
  });
}
