import { cookies } from "next/headers";
import Header from "@/shared/components/Header";
import Footer from "@/shared/components/Footer";
import { getCurrentUser } from "../../features/user/api/userApis";

export default async function BlogLayout({ children }) {
  let currentUser = null;
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (token) {
      const response = await getCurrentUser({
        headers: {
          Cookie: `token=${token}`,
        },
        cache: "no-store",
      });

      currentUser = response?.data || response?.user || null;
    }
  } catch (err) {
    if (err.status === 401) {
      currentUser = null;
    } else {
      throw err;
    }
  }

  return (
    <div className="bg-gray-200">
      <Header user={currentUser} />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </div>
  );
}
