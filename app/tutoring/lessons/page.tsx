import { lessonsColumns, lessons } from "./columns";
import { DataTable } from "./data-table";
import { getCurrentUserEmail } from "@/lib/get-current-user";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

async function getData(): Promise<lessons[]> {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";

  // Middleware handles authentication and tutor check
  const userEmail = await getCurrentUserEmail();
  const userRes = await fetch(
    `${baseUrl}/api/database/user/getUserByEmail?email=${userEmail}`,
  );
  const userJson = await userRes.json();
  if (userJson.success !== true) {
    console.error("Error:", userJson.error);
  }
  const user = userJson.data;

  const res = await fetch(
    `${baseUrl}/api/database/tutors/getLessonsByID?user_id=${user.id}`,
  );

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
          <Link href="/tutoring">
            <Button
              variant="ghost"
              className="text-white hover:bg-green-800 hover:text-white mb-4 -ml-2"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Tutoring Dashboard
            </Button>
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold">My Lessons</h1>
          <p className="text-gray-200 mt-2 text-sm md:text-base">
            View all your scheduled lessons
          </p>
        </div>
      </div>
      <div className="container mx-auto py-8 px-4">
        <DataTable columns={lessonsColumns} data={data} />
      </div>
    </div>
  );
}
