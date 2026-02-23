import { studentColumns, Students } from "./columns";
import { DataTable } from "./data-table";
import { getCurrentUserEmail } from "@/lib/get-current-user";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

async function getData(): Promise<{ info: Students[]; user_id: string }> {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";

  // Middleware handles authentication
  const userEmail = await getCurrentUserEmail();
  const userRes = await fetch(
    `${baseUrl}/api/database/user/getUserByEmail?email=${userEmail}`,
  );

  if (!userRes.ok) {
    console.error("Error fetching user:", userRes.statusText);
    return { info: [], user_id: "" };
  }

  const userJson = await userRes.json();

  if (userJson.success !== true || !userJson.data?.id) {
    console.error("Error: unable to resolve current user", userJson.error);
    return { info: [], user_id: "" };
  }

  const user = userJson.data;

  const res = await fetch(
    `${baseUrl}/api/database/parents/getStudentsForParentByID?user_id=${user.id}`,
  );

  if (!res.ok) {
    console.error("Error fetching students:", res.statusText);
    return { info: [], user_id: user.id };
  }

  const data = await res.json();

  if (data.success != true) {
    console.error("Error:", data.error);
    return { info: [], user_id: user.id };
  }

  return { info: data.data || [], user_id: user.id };
}

export default async function DemoPage() {
  const data = await getData();

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="bg-green-900 text-white py-8 px-4 md:px-8 shadow-md">
        <div className="max-w-7xl mx-auto">
          <Link href="/parents">
            <Button
              variant="ghost"
              className="text-white hover:bg-green-800 hover:text-white mb-4 -ml-2"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Parent Dashboard
            </Button>
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold">My Students</h1>
          <p className="text-gray-200 mt-2 text-sm md:text-base">
            View and manage your students' tutoring applications and classes
          </p>
        </div>
      </div>
      <div className="container mx-auto py-8 px-4">
        <DataTable
          columns={studentColumns}
          data={data.info}
          user_id={data.user_id}
        />
      </div>
    </div>
  );
}
