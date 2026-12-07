import { z } from "zod";

export const signupSchema = z
  .object({
    fullName: z
      .string()
      .min(1, "Name is required.")
      .min(2, "Name must be at least 2 characters.")
      .max(100, "Name cannot exceed 100 characters."),
    email: z.email("Please enter a valid email.").trim().toLowerCase(),
    password: z.string("").min(6, "Password must be at least 6 characters."),
    confirmPassword: z.string().min(1, "Please confirm your password."),
    role: z.string().min(1, "Role is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });
