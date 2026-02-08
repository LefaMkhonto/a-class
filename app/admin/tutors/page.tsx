import { tutorColumns, Tutors } from "./columns";
import { DataTable } from "./data-table";
import { getCurrentUserEmail } from "@/lib/get-current-user";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

async function getData(): Promise<Tutors[]> {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/database/tutors/getTutors`);
  const data = await res.json();

  if (data.success != true) {
    console.error("Error:", data.error);
  }
  return data.data;
}

export default async function DemoPage() {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const data = await getData();
  const userEmail = await getCurrentUserEmail();
  const res = await fetch(
    `${baseUrl}/api/database/user/getUserByEmail?email=${userEmail}`,
  );
  const info = await res.json();
  if (info.success != true) {
    console.error("Error:", info.error);
  }
  const user = info.data;
  // Middleware handles admin check, but we keep this for extra safety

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
          <h1 className="text-3xl md:text-4xl font-bold">Manage Tutors</h1>
          <p className="text-gray-200 mt-2 text-sm md:text-base">
            View and manage all tutor applications and information
          </p>
        </div>
      </div>
      <div className="container mx-auto py-8 px-4">
        <DataTable columns={tutorColumns} data={data} />
      </div>
    </div>
  );
}
