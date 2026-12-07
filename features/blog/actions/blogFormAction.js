import { z } from "zod";
import { blogSchema } from "../validation/blogSchema";
import { createBlog, updateBlog } from "../api/blogApis";

export async function blogFormAction({
  prevState,
  formData,
  mode,
  blogId,
  imageData,
}) {
  const rawValues = {
    title: formData.get("title") ?? "",
    description: formData.get("description") ?? "",
    blogImageKey: imageData.blogImageKey ?? "",
    category: formData.get("category") ?? "",
  };

  const parsed = blogSchema.safeParse(rawValues);

  if (!parsed.success) {
    return {
      success: false,
      message: "",
      errors: z.flattenError(parsed.error).fieldErrors,
      values: rawValues,
    };
  }

  try {
    if (mode === "create") {
      await createBlog(parsed.data);
    } else {
      await updateBlog(blogId, parsed.data);
    }

    return {
      success: true,
      message: blogId
        ? "Blog updated successfully."
        : "Blog created successfully.",
      errors: {},
      values: rawValues,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error?.response?.data?.message ||
        error.message ||
        "Something went wrong",
      errors: {},
      values: rawValues,
    };
  }
}
