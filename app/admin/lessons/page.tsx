import { lessonsColumns, lessons } from "./columns";
import { DataTable } from "./data-table";

async function getData(): Promise<lessons[]> {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/database/lessons/getLessons`);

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
