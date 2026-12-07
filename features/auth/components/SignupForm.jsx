"use client";

import { useState, useActionState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { formatRole } from "@/utils/formatRole";
import FileUpload from "@/shared/components/FileUpload";
import Link from "next/link";
import { signupFormAction } from "../actions/signupFormAction";

const defaultValues = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
  role: "USER",
  profileImage: "",
};

export default function SignupForm() {
  const router = useRouter();
  const roles = ["USER", "ADMIN"];
  const [profileImage, setProfileImage] = useState("");

  const onUploadSuccess = (file) => {
    setProfileImage(file.filePath);
  };

  const [state, formAction, isPending] = useActionState(
    async (prevState, formData) => {
      const result = await signupFormAction({
        prevState,
        formData,
        profileImage,
      });

      if (result.success) {
        toast.success(result.message);
        router.replace("/login");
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
        <h2 className="text-3xl font-bold">Create Account</h2>

        <p className="mt-2 text-gray-500">Start your blogging journey.</p>

        <form action={formAction} className="mt-4 space-y-5" noValidate>
          <div className="mb-3">
            <label className="block text-sm font-medium mb-1">Full Name</label>
            <input
              type="text"
              name="fullName"
              placeholder="Enter your name"
              className="w-full rounded-lg border py-3 px-2"
              defaultValue={state.values.fullName}
            />
            {state.errors?.fullName?.[0] && (
              <p className="text-sm text-red-500 mt-1">
                {state.errors?.fullName?.[0]}
              </p>
            )}
          </div>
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
          <div className="mb-3">
            <label className="block text-sm font-medium mb-1">
              Confirm password
            </label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm password"
              className="w-full rounded-lg border py-3 px-2"
              defaultValue={state.values.confirmPassword}
            />
            {state.errors?.confirmPassword?.[0] && (
              <p className="text-sm text-red-500 mt-1">
                {state.errors?.confirmPassword?.[0]}
              </p>
            )}
          </div>
          <div className="mb-3">
            <label className="block text-sm font-medium mb-1">User Role</label>
            <select
              name="role"
              id="role"
              className="w-full rounded-lg border py-3 px-2"
              defaultValue={state.values.role}
            >
              {roles.map((role, index) => (
                <option key={index} value={role}>
                  {formatRole(role)}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-3">
            <label className="block text-sm font-medium mb-1">
              User Profile
            </label>
            <FileUpload folder="profiles" onUploadSuccess={onUploadSuccess} />
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-blue-700 py-3 text-white cursor-pointer disabled:bg-gray-400"
            disabled={isPending}
          >
            Sign up
          </button>
          <div className="text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-blue-600 hover:text-blue-700 hover:underline"
            >
              Log in
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
