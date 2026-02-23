export const dynamic = "force-dynamic";

import { classesColumns } from "./columns";
import { DataTable } from "./data-table";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

async function getData(slug: string) {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";

  // Middleware handles authentication and admin check

  const res = await fetch(
    `${baseUrl}/api/database/students/getStudentByID?student_id=${slug}`,
  );

  const data = await res.json();

  if (data.success != true) {
    console.error("Error:", data.error);
  }
  return data.data;
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getData(slug);
  const classes = data.flattenedMemberships;

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="bg-blue-900 text-white py-8 px-4 md:px-8 shadow-md">
        <div className="max-w-7xl mx-auto">
          <Link href="/admin/students">
            <Button
              variant="ghost"
              className="text-white hover:bg-blue-800 hover:text-white mb-4 -ml-2"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Students
            </Button>
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold">Student Details</h1>
          <p className="text-gray-200 mt-2 text-sm md:text-base">
            View comprehensive information about this student and their classes
          </p>
        </div>
      </div>
      <div className="container mx-auto py-8 px-4">
        <div className="mb-6 p-6 border border-gray-200 rounded-lg bg-white shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Student Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-md">
              <span className="text-sm text-gray-600">Student Name</span>
              <p className="font-semibold text-gray-900">
                {data?.student?.student_name}
              </p>
            </div>
            <div className="bg-gray-50 p-4 rounded-md">
              <span className="text-sm text-gray-600">School</span>
              <p className="font-semibold text-gray-900">
                {data?.student?.school || "N/A"}
              </p>
            </div>
            <div className="bg-gray-50 p-4 rounded-md">
              <span className="text-sm text-gray-600">Email</span>
              <p className="font-semibold text-gray-900">
                {data?.student?.email_for_lesson || "N/A"}
              </p>
            </div>
            <div className="bg-gray-50 p-4 rounded-md">
              <span className="text-sm text-gray-600">Parent Name</span>
              <p className="font-semibold text-gray-900">
                {data?.parent?.name} {data?.parent?.surname}
              </p>
            </div>
            <div className="bg-gray-50 p-4 rounded-md">
              <span className="text-sm text-gray-600">Parent Email</span>
              <p className="font-semibold text-gray-900">
                {data?.parent?.email}
              </p>
            </div>
            <div className="bg-gray-50 p-4 rounded-md">
              <span className="text-sm text-gray-600">Parent Phone Number</span>
              <p className="font-semibold text-gray-900">
                {data?.parent?.phone_number || "N/A"}
              </p>
            </div>
          </div>
        </div>
        <div className="mb-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Classes & Tutors
          </h2>
        </div>
        <DataTable columns={classesColumns} data={classes} />
      </div>
    </div>
  );
}
