import { apiClient } from "@/shared/api/apiClient";
import { ENDPOINTS } from "@/shared/api/endpoints";

export function getBlogCategories() {
  return apiClient(ENDPOINTS.BLOGS.CATEGORIES);
}

// export function getAllBlogs() {
//   return apiClient(ENDPOINTS.BLOGS.ALL_BLOGS, {
//     cache: "no-store",
//   });
// }

export function getBlogDetails(id) {
  return apiClient(`${ENDPOINTS.BLOGS.BLOG_BY_ID(id)}`);
}

export function createBlog(payload) {
  return apiClient(ENDPOINTS.BLOGS.CREATE, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateBlog(id, payload) {
  return apiClient(`${ENDPOINTS.BLOGS.UPDATE(id)}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export function deleteBlog(id) {
  return apiClient(`${ENDPOINTS.BLOGS.DELETE(id)}`, {
    method: "DELETE",
  });
}
