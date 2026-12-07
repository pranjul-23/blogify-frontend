"use client";

import { useState, useTransition, useActionState } from "react";
import toast from "react-hot-toast";
import FileUpload from "../../../shared/components/FileUpload";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { blogFormAction } from "../actions/blogFormAction";

const defaultValues = {
  title: "",
  description: "",
  blogImage: "",
  category: "",
  blogImageKey: "",
};

export default function BlogForm({
  initialValues = defaultValues,
  categories,
  mode = "create",
  blogId = null,
}) {
  const [imageData, setImageData] = useState({
    blogImage: initialValues.blogImage ?? "",
    blogImageKey: initialValues.blogImageKey ?? "",
  });
  const [isNavigating, startTransition] = useTransition();
  const router = useRouter();

  const [state, formAction, isPending] = useActionState(
    async (prevState, formData) => {
      const result = await blogFormAction({
        prevState,
        formData,
        mode,
        blogId,
        imageData,
      });

      if (result.success) {
        toast.success(result.message);
        startTransition(() => {
          router.push("/");
          router.refresh();
        });
      } else if (result.message) {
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
        ...initialValues,
      },
    },
  );

  const onUploadSuccess = (file) => {
    setImageData((prev) => ({
      ...prev,
      blogImage: file.filepath,
      blogImageKey: file.fileKey,
    }));
  };

  const isSubmitting = isPending || isNavigating;

  return (
    <form action={formAction} noValidate>
      <div className="mb-3">
        <label className="block text-sm mb-1">Title</label>
        <input
          type="text"
          name="title"
          placeholder="Enter the title"
          defaultValue={state.values.title}
          className="w-full border rounded-lg py-3 px-2"
        />
        {state.errors?.title?.[0] && (
          <p className="text-sm text-red-500 font-medium mt-1">
            {state.errors.title[0]}
          </p>
        )}
      </div>
      <div className="mb-4">
        <label className="block text-sm mb-1">Description</label>
        <textarea
          name="description"
          defaultValue={state.values.description}
          className="w-full border rounded-lg py-3 px-2"
        ></textarea>
        {state.errors?.description?.[0] && (
          <p className="text-sm text-red-500 font-medium mt-1">
            {state.errors.description[0]}
          </p>
        )}
      </div>
      <div className="mb-3">
        <label className="block text-sm mb-1">Blog Image</label>
        {imageData.blogImage && (
          <Image
            src={imageData.blogImage}
            width={800}
            height={400}
            alt="blog_pic"
            className="border-b border-black mb-2"
            placeholder="blur"
            blurDataURL="data:image/..."
          />
        )}
        <FileUpload folder="blogs" onUploadSuccess={onUploadSuccess} />

        {state.errors?.blogImageKey?.[0] && (
          <p className="text-sm text-red-500 font-medium mt-1">
            {state.errors.blogImageKey[0]}
          </p>
        )}
      </div>
      <div className="mb-3">
        <label className="block text-sm mb-1">Category</label>
        <select
          name="category"
          key={state.values.category}
          defaultValue={state.values.category}
          className="w-full border rounded-sm p-2"
        >
          <option value="" disabled>
            Select a category
          </option>
          {categories?.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        {state.errors?.category?.[0] && (
          <p className="text-sm text-red-500 font-medium mt-1">
            {state.errors.category[0]}
          </p>
        )}
      </div>
      <button
        type="submit"
        className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition cursor-pointer disabled:bg-green-50"
        disabled={isSubmitting}
      >
        {isSubmitting
          ? mode === "edit"
            ? "Updating..."
            : "Publishing..."
          : mode === "edit"
            ? "Update Blog"
            : "Publish"}
      </button>
    </form>
  );
}
