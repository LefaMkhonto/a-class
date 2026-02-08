import { Metadata } from "next";
import { getCurrentUserEmail } from "@/lib/get-current-user";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Tutors",
};

export default async function Home() {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const userEmail = await getCurrentUserEmail();

  const res = await fetch(
    `${baseUrl}/api/database/user/getUserByEmail?email=${userEmail}`,
  );
  const data = await res.json();
  if (data.success != true) {
    console.error("Error:", data.error);
  }
  const user = data.data;
  // Middleware handles admin check, but we keep this for extra safety
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="bg-green-900 text-white py-8 px-4 md:px-8 shadow-md">
        <div className="max-w-7xl mx-auto">
          <Link href="/">
            <Button
              variant="ghost"
              className="text-white hover:bg-green-800 hover:text-white mb-4 -ml-2"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold">Admin Dashboard</h1>
          <p className="text-gray-200 mt-2 text-sm md:text-base">
            Welcome, {user?.name ?? user?.email ?? "Administrator"} - Manage tutors, students, lessons, classes and payments
          </p>
        </div>
      </div>

      <div className="container mx-auto py-8 px-4">
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          <a
              href="/admin/tutors"
              className="group block rounded-lg bg-white p-5 shadow-sm hover:shadow-lg transition-colors border border-transparent hover:border-slate-200"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-gradient-to-br from-sky-500 to-indigo-600 text-white">
                  {/* tutor icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M5.121 17.804A4 4 0 0110 15h4a4 4 0 014.879 2.804M15 11a3 3 0 10-6 0 3 3 0 006 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-slate-900">Tutors</h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Approve tutors and Create classes
                  </p>
                </div>
              </div>
            </a>
  
            <a
              href="/admin/students"
              className="group block rounded-lg bg-white p-5 shadow-sm hover:shadow-lg transition-colors border border-transparent hover:border-slate-200"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
                  {/* students icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M16 11V7a4 4 0 00-8 0v4M5 20h14"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-slate-900">
                    Students
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Approve students and Add students to classes
                  </p>
                </div>
              </div>
            </a>

            <a
              href="/admin/lessons"
              className="group block rounded-lg bg-white p-5 shadow-sm hover:shadow-lg transition-colors border border-transparent hover:border-slate-200"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-gradient-to-br from-orange-500 to-rose-500 text-white">
                  {/* lessons icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M8 7V3m8 4V3M3 21h18M21 7l-9 6-9-6"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-slate-900">
                    Lessons
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    View lessons tutors have had
                  </p>
                </div>
              </div>
            </a>

            <a
              href="/admin/classes"
              className="group block rounded-lg bg-white p-5 shadow-sm hover:shadow-lg transition-colors border border-transparent hover:border-slate-200"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-gradient-to-br from-violet-500 to-purple-600 text-white">
                  {/* classes icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M4 6h16M4 10h16M4 14h16M4 18h16"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-slate-900">
                    Classes
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Manage classes, Pay tutors and Delete classes
                  </p>
                </div>
              </div>
            </a>

            <a
              href="/admin/recieved-pay"
              className="group block rounded-lg bg-white p-5 shadow-sm hover:shadow-lg transition-colors border border-transparent hover:border-slate-200"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-gradient-to-br from-cyan-500 to-sky-600 text-white">
                  {/* received payments icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M12 8c-3.866 0-7 1.79-7 4s3.134 4 7 4 7-1.79 7-4-3.134-4-7-4zM12 4v4"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-slate-900">
                    Received Payments
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Records of payments you received
                  </p>
                </div>
              </div>
            </a>

            <a
              href="/admin/paid-tutors"
              className="group block rounded-lg bg-white p-5 shadow-sm hover:shadow-lg transition-colors border border-transparent hover:border-slate-200"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-gradient-to-br from-rose-500 to-pink-600 text-white">
                  {/* paid tutors icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M12 8c1.657 0 3-.895 3-2s-1.343-2-3-2-3 .895-3 2 1.343 2 3 2zM6 20v-2a4 4 0 014-4h4a4 4 0 014 4v2"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-slate-900">
                    Paid Tutors
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Tutors who have been paid
                  </p>
                </div>
              </div>
          </a>
        </div>
      </div>
    </div>
  );
}
