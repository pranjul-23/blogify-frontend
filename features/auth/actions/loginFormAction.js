import { z } from "zod";
import { loginSchema } from "../validation/loginSchema";
import { loginUser } from "../api/authApis";

export async function loginFormAction({ _prevState, formData }) {
  const rawValues = {
    email: formData.get("email"),
    password: formData.get("password"),
  };

  const parsed = loginSchema.safeParse(rawValues);

  if (!parsed.success) {
    return {
      status: false,
      message: "",
      errors: z.flattenError(parsed.error).fieldErrors,
      values: rawValues,
    };
  }

  try {
    await loginUser(parsed.data);
    return {
      success: true,
      message: "User is logged in successfully.",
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
