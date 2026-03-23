import { getCurrentUserEmail } from "@/lib/get-current-user";
import { classesColumns, classes } from "./columns";
import { DataTable } from "./data-table";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

async function getData(): Promise<classes[]> {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const userEmail = await getCurrentUserEmail();

  const userRes = await fetch(
    `${baseUrl}/api/database/user/getUserByEmail?email=${userEmail}`,
    { cache: "no-store" },
  );
  const userData = await userRes.json();
  if (userData.success != true) {
    console.error("Error:", userData.error);
    return [];
  }
  const user = userData.data;
  // Middleware handles tutor check, but we keep this for extra safety

  const res = await fetch(
    `${baseUrl}/api/database/tutors/getClasses?user_id=${user.id}`,
    { cache: "no-store" },
  ); // getClasses

  const data = await res.json();

  if (data.success != true) {
    console.error("Error:", data.error);
    return [];
  }
  return data.data?.flattenedMemberships || [];
}

export default async function DemoPage() {
  const data = await getData();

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
              Back to Tutoring Dashboard
            </Button>
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold">My Classes</h1>
          <p className="text-gray-200 mt-2 text-sm md:text-base">
            Manage your classes, students, and lesson bookings
          </p>
        </div>
      </div>
      <div className="container mx-auto py-8 px-4">
        <DataTable columns={classesColumns} data={data} />
      </div>
    </div>
  );
}
