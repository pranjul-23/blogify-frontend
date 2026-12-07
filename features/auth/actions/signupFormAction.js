import { z } from "zod";
import { signupSchema } from "../validation/signupSchema";
import { signupUser } from "../api/authApis";

export async function signupFormAction({ _prevState, formData, profileImage }) {
  const rawValues = {
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
    role: formData.get("role"),
    profileImage: profileImage ?? "",
  };

  const parsed = signupSchema.safeParse(rawValues);

  if (!parsed.success) {
    return {
      status: false,
      message: "",
      errors: z.flattenError(parsed.error).fieldErrors,
      values: rawValues,
    };
  }

  try {
    await signupUser(parsed.data);
    return {
      success: true,
      message: "User is created successfully.",
      errors: {},
      values: rawValues,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error?.response?.data?.message ||
        error.message ||
        "Something went wrong.",
      errors: {},
      values: rawValues,
    };
  }
}
