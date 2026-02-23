import { classesColumns } from "./columns";
import { DataTable } from "./data-table";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

async function getData(slug: string) {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";

  // Middleware handles authentication and admin check

  const res = await fetch(
    `${baseUrl}/api/database/tutors/getClasses?tutor_id=${slug}`,
  ); // getClasses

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
  const resolvedParams = await params;
  const data = await getData(resolvedParams.slug);
  const classes = data.flattenedMemberships;
  const matricResults = data?.updatedTutorInfo?.matric_results;

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="bg-green-900 text-white py-8 px-4 md:px-8 shadow-md">
        <div className="max-w-7xl mx-auto">
          <Link href="/admin/tutors">
            <Button
              variant="ghost"
              className="text-white hover:bg-green-800 hover:text-white mb-4 -ml-2"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Tutors
            </Button>
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold">Tutor Details</h1>
          <p className="text-gray-200 mt-2 text-sm md:text-base">
            View comprehensive information about this tutor and their classes
          </p>
        </div>
      </div>
      <div className="container mx-auto py-8 px-4">
        <div className="mb-6 p-6 border border-gray-200 rounded-lg bg-white shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">
              Tutor Information
            </h2>
            {matricResults && (
              <Link
                href={`/admin/tutors/${resolvedParams.slug}/matric-results`}
              >
                <Button className="bg-green-900 hover:bg-green-700 text-white">
                  <FileText className="mr-2 h-4 w-4" />
                  View Matric Results
                </Button>
              </Link>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-md">
              <span className="text-sm text-gray-600">Name</span>
              <p className="font-semibold text-gray-900">
                {data?.updatedTutorInfo.name} {data.updatedTutorInfo.surname}
              </p>
            </div>
            <div className="bg-gray-50 p-4 rounded-md">
              <span className="text-sm text-gray-600">Degree</span>
              <p className="font-semibold text-gray-900">
                {data.updatedTutorInfo.degreeTitle}
              </p>
            </div>
            <div className="bg-gray-50 p-4 rounded-md">
              <span className="text-sm text-gray-600">Phase</span>
              <p className="font-semibold text-gray-900">
                {data.updatedTutorInfo.state_of_study}
              </p>
            </div>
            <div className="bg-gray-50 p-4 rounded-md">
              <span className="text-sm text-gray-600">Email</span>
              <p className="font-semibold text-gray-900">
                {data.updatedTutorInfo.email}
              </p>
            </div>
            <div className="bg-gray-50 p-4 rounded-md">
              <span className="text-sm text-gray-600">Phone Number</span>
              <p className="font-semibold text-gray-900">
                {data.updatedTutorInfo.phone}
              </p>
            </div>
            <div className="bg-gray-50 p-4 rounded-md md:col-span-2">
              <span className="text-sm text-gray-600">Subjects</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {Array.isArray(data.updatedTutorInfo.subjectTitles) &&
                data.updatedTutorInfo.subjectTitles.length > 0 ? (
                  data.updatedTutorInfo.subjectTitles.map(
                    (s: any, i: number) => (
                      <span
                        key={i}
                        className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {typeof s === "string"
                          ? s
                          : (s.title ?? s.name ?? String(s))}
                      </span>
                    ),
                  )
                ) : (
                  <span className="text-gray-500">None</span>
                )}
              </div>
            </div>
          </div>
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-md">
            <h3 className="text-sm font-semibold text-blue-900 mb-2">
              Payment Information
            </h3>
            {data?.updatedTutorInfo?.last_paid_amount &&
            data?.updatedTutorInfo?.updated_last_paid_date ? (
              <p className="text-sm text-blue-800">
                Last paid{" "}
                <span className="font-semibold">
                  R{data.updatedTutorInfo.last_paid_amount}
                </span>{" "}
                on{" "}
                <span className="font-semibold">
                  {data.updatedTutorInfo.updated_last_paid_date}
                </span>
              </p>
            ) : (
              <p className="text-sm text-blue-800">
                No payment history available
              </p>
            )}
          </div>
        </div>
        <div className="mb-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Classes & Students
          </h2>
        </div>
        <DataTable columns={classesColumns} data={classes} />
      </div>
    </div>
  );
}
