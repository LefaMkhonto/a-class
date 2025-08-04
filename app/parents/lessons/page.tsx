import { getServerSession } from "next-auth";
import { lessonsColumns, lessons } from "./columns";
import { DataTable } from "./data-table";
import { authConfig } from "@/lib/auth";
import { redirect } from "next/navigation";

async function getData(): Promise<lessons[]> {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const session = await getServerSession(authConfig);

  if (!session) return redirect("/");

  const userRes = await fetch(
    `${baseUrl}/api/database/user/getUserByEmail?email=${session?.user?.email}`
  );
  const userData = await userRes.json();
  if (userData.success != true) {
    console.error("Error:", userData.error);
  }
  const user = userData.data;
  const res = await fetch(
    `${baseUrl}/api/database/parents/getLessons?user_id=${user.id}`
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
    <div className="container mx-auto py-10">
      <DataTable columns={lessonsColumns} data={data} />
    </div>
  );
}
