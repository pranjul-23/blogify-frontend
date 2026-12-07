export const dynamic = "force-dynamic";

import BlogList from "@/features/blog/components/BlogList";
import { getAllBlogs } from "@/features/blog/api/blogServerApis";

export default async function Home() {
  const { data } = await getAllBlogs();

  return (
    <>
      {data?.length > 0 ? (
        <BlogList blogs={data} />
      ) : (
        <div className="flex items-center justify-center h-screen">
          No blogs found.
        </div>
      )}
    </>
  );
}
