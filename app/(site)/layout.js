
import Header from "@/shared/components/Header";
import Footer from "@/shared/components/Footer";
import { getCurrentUser } from "@/features/user/api/userApis";

export default async function BlogLayout({ children }) {
  let currentUser = await getCurrentUser();

  return (
    <div className="bg-gray-200">
      <Header user={currentUser} />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </div>
  );
}
