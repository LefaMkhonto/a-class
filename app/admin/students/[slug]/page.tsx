export const dynamic = "force-dynamic";

import { classesColumns, Classes } from "./columns";
import { getServerSession } from "next-auth";
import { DataTable } from "./data-table";
import { authConfig } from "@/lib/auth";
import { redirect } from "next/navigation";

async function getData(slug: string) {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const session = await getServerSession(authConfig);

  if (!session) return redirect("/");

  const res = await fetch(
    `${baseUrl}/api/database/students/getStudentByID?user_id=${slug}`
  ); // getClasses

  const data = await res.json();

  if (data.success != true) {
    console.error("Error:", data.error);
  }
  return data.data;
}

export default async function Page({ params }: { params: { slug: string } }) {
  const data = await getData(params.slug);
  const classes = data.flattenedMemberships; // data is already Classes[]
  return (
    <div className="container mx-auto py-10">
      <div className="mb-6 p-4 border rounded bg-gray-50">
        <h2 className="text-lg font-semibold mb-2">Parent Information</h2>
        <div>
          <span className="font-medium">Name:</span> {data.parent?.name}{" "}
          {data.parent?.surname}
        </div>
        <div>
          <span className="font-medium">Phone Number:</span>{" "}
          {data.parent?.phone_number}
        </div>
        <div>
          <span className="font-medium">Email:</span> {data.parent?.email}
        </div>
      </div>
      <div className="container mx-auto py-10">
        <DataTable columns={classesColumns} data={classes} />
      </div>
    </div>
  );
}
