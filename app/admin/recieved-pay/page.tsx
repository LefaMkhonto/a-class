import { RecievedPay, RecievedPayColumns } from "./columns";
import { DataTable } from "./data-table";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

async function getData(): Promise<RecievedPay[]> {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";

  // Middleware handles authentication and admin check

  const res = await fetch(`${baseUrl}/api/database/payments/receivedPay`);

  //C:\Users\User\Desktop\Coding practice\Business\A-class\a-class\app\api\database\payments\receivedPay
  const data = await res.json();

  if (data.success != true) {
    console.error("Error:", data.error);
  }
  return data.data;
}

export default async function DemoPage() {
  const data = await getData();

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="bg-green-900 text-white py-8 px-4 md:px-8 shadow-md">
        <div className="max-w-7xl mx-auto">
          <Link href="/admin">
            <Button
              variant="ghost"
              className="text-white hover:bg-green-800 hover:text-white mb-4 -ml-2"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Admin Dashboard
            </Button>
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold">Payment Records</h1>
          <p className="text-gray-200 mt-2 text-sm md:text-base">
            View all received payments from students
          </p>
        </div>
      </div>
      <div className="container mx-auto py-8 px-4">
        <DataTable columns={RecievedPayColumns} data={data} />
      </div>
    </div>
  );
}
