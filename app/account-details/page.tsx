import { Metadata } from "next";
import { getCurrentUserEmail } from "@/lib/get-current-user";
import AccountDetails from "@/components/common/AccountDetails";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Account Details",
};

const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
export default async function Page() {
  const userEmail = await getCurrentUserEmail();
  const userRes = await fetch(
    `${baseUrl}/api/database/user/getUserByEmail?email=${userEmail}`,
  );
  const userData = await userRes.json();
  if (userData.success != true) {
    console.error("Error:", userData.error);
  }
  const dbUser = userData.data;

  // If the user is not found in the database (e.g., account deleted), redirect to a logout page
  if (!dbUser) {
    return redirect("/logout");
  }
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="bg-green-900 text-white py-8 px-4 md:px-8 shadow-md">
        <div className="max-w-7xl mx-auto">
          <Link href="/">
            <Button variant="ghost" className="text-white hover:bg-green-800 hover:text-white mb-4 -ml-2">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold">Account Details</h1>
          <p className="text-gray-200 mt-2 text-sm md:text-base">
            Manage your account information and settings
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <AccountDetails
          email={dbUser?.email}
          name={dbUser?.name}
          surname={dbUser?.surname}
        />
      </div>
    </div>
  );
}
