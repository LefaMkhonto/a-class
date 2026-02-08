import { getCurrentUserEmail } from "@/lib/get-current-user";
import { notFound, redirect } from "next/navigation";
import UpdateAccountDetailsForm from "@/components/forms/update-banking-details";
import { cache } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";

export default async function Page() {
  const userEmail = await getCurrentUserEmail();

  const res = await fetch(
    `${baseUrl}/api/database/user/getUserByEmail?email=${userEmail}`,
  );
  const data = await res.json();
  if (data.success != true) {
    console.error("Error:", data.error);
  }
  const user = data.data;

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="bg-green-900 text-white py-8 px-4 md:px-8 shadow-md">
        <div className="max-w-7xl mx-auto">
          <Link href="/tutoring/finances">
            <Button
              variant="ghost"
              className="text-white hover:bg-green-800 hover:text-white mb-4 -ml-2"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Finances
            </Button>
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold">
            Update Bank Details
          </h1>
          <p className="text-gray-200 mt-2 text-sm md:text-base">
            Update your banking information for withdrawals
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <UpdateAccountDetailsForm
          client_token={user.tradesafe_token}
          name={user.name}
          surname={user.surname}
        />
      </div>
    </div>
  );
}
