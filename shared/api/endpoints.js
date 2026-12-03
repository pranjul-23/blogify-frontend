export const ENDPOINTS = {
  AUTH: {
    SIGNUP: "/api/auth/signup",
    LOGIN: "/api/auth/login",
    LOGOUT: "/api/auth/logout",
  },
  BLOGS: {
    CATEGORIES: "/api/blogs/categories",
    CREATE: "/api/blogs/create",
    ALL_BLOGS: "/api/blogs",
    BLOG_BY_ID: (id) => `/api/blogs/${id}`,
    UPDATE: (id) => `/api/blogs/update/${id}`,
    DELETE: (id) => `/api/blogs/delete/${id}`,
    MY_BLOGS: "/api/blogs/my-blogs",
  },
  USER: {
    ME: "/api/user/me",
    USER_BY_ID: (id) => `/api/user/${id}`,
  },
  UPLOAD: "/api/file/upload",
};
