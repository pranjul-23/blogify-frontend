"use client";

import { z } from "zod";
import { useActionState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Link from "next/link";
import { loginFormAction } from "../actions/loginFormAction";

const defaultValues = {
  email: "",
  password: "",
};

export default function LoginForm() {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    async (prevState, formData) => {
      const result = await loginFormAction({ prevState, formData });

      if (result.success) {
        toast.success(result.message);
        router.replace("/");
      } else {
        toast.error(result.message);
      }

      return result;
    },
    {
      success: false,
      message: "",
      errors: {},
      values: {
        ...defaultValues,
      },
    },
  );

  return (
    <div className="flex items-center justify-center p-8">
      <div className="w-full max-w-md">
        <h2 className="text-3xl font-bold">Login</h2>

        <p className="mt-2 text-gray-500">Start your blogging journey.</p>

        <form action={formAction} className="mt-4 space-y-5" noValidate>
          <div className="mb-3">
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="w-full rounded-lg border py-3 px-2"
              defaultValue={state.values.email}
            />
            {state.errors?.email?.[0] && (
              <p className="text-sm text-red-500 mt-1">
                {state.errors?.email?.[0]}
              </p>
            )}
          </div>
          <div className="mb-3">
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              className="w-full rounded-lg border py-3 px-2"
              defaultValue={state.values.password}
            />

            {state.errors?.password?.[0] && (
              <p className="text-sm text-red-500 mt-1">
                {state.errors?.password?.[0]}
              </p>
            )}
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-blue-700 py-3 text-white cursor-pointer disabled:bg-gray-400"
            disabled={isPending}
          >
            Login
          </button>
          <div className="text-center text-sm text-gray-600">
            Don't have an account?{" "}
            <Link
              href="/signup"
              className="font-medium text-blue-600 hover:text-blue-700 hover:underline"
            >
              Sign up
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
