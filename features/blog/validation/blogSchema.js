import { z } from "zod";

export const blogSchema = z.object({
  title: z
    .string()
    .trim()
    .min(5, "Title must be at least 5 characters.")
    .max(150, "Title cannot exceed 150 characters."),
  description: z
    .string()
    .trim()
    .min(20, "Content must be at least 20 characters."),
  category: z.coerce
    .number("Please select a valid category.")
    .int()
    .positive("Please select a category."),
  blogImageKey: z.string().trim().min(1, "Please upload a cover image."),
});
