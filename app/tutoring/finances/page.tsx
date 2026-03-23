import { Metadata } from "next";
import { getCurrentUserEmail } from "@/lib/get-current-user";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getClientToken } from "@/src/graphql/queries/get-client-token";
import FinanceDetails from "@/components/tutoring/Finances";

export const metadata: Metadata = {
  title: "Account Details",
};

const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
type BankAccount = {
  accountNumber: string;
  accountType: string;
  bankName: string;
  branchCode: string;
};

type Token = {
  balance?: number | null | undefined;
  bankAccount?: BankAccount;
  // add other properties if needed
};

type ClientInfo = {
  token?: Token;
  // add other properties if needed
};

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

  let clientInfo: ClientInfo | null = null;
  try {
    clientInfo = (await getClientToken(user?.tradesafe_token)) as ClientInfo;
  } catch (error) {
    console.error("Error getting client info:", error);
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">
            Error Loading Account
          </h1>
          <p className="text-gray-600">
            Unable to load your financial information. Please try again later.
          </p>
          <Link href="/tutoring" className="mt-4 inline-block">
            <Button>Return to Dashboard</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="bg-green-900 text-white py-8 px-4 md:px-8 shadow-md">
        <div className="max-w-7xl mx-auto">
          <Link href="/tutoring">
            <Button
              variant="ghost"
              className="text-white hover:bg-green-800 hover:text-white mb-4 -ml-2"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold">Finances</h1>
          <p className="text-gray-200 mt-2 text-sm md:text-base">
            Manage your earnings and account details
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <FinanceDetails
          balance={clientInfo?.token?.balance ?? null}
          accountNumber={clientInfo?.token?.bankAccount?.accountNumber}
          accountType={clientInfo?.token?.bankAccount?.accountType}
          bankName={clientInfo?.token?.bankAccount?.bankName}
          branchCode={clientInfo?.token?.bankAccount?.branchCode}
          client_token={user?.tradesafe_token}
        />
      </div>
    </div>
  );
}
