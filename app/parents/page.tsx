import { Metadata } from "next";
import { getCurrentUserEmail } from "@/lib/get-current-user";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

// filepath: c:\Users\User\Desktop\Coding practice\Business\A-class\a-class\app\parents\page.tsx

export const metadata: Metadata = {
  title: "Parents",
};

export default async function ParentsPage() {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const userEmail = await getCurrentUserEmail();

  const res = await fetch(
    `${baseUrl}/api/database/user/getUserByEmail?email=${userEmail}`,
  );
  const data = await res.json();
  if (data.success !== true) {
    console.error("Error:", data.error);
  }
  const user = data.data;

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
          <h1 className="text-3xl md:text-4xl font-bold">Parent Dashboard</h1>
          <p className="text-gray-200 mt-2 text-sm md:text-base">
            Welcome, {user?.name ?? user?.email ?? "Parent"} - Manage payments,
            lessons and classes for your children
          </p>
        </div>
      </div>

      <div className="container mx-auto py-8 px-4">
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href="/parents/pay"
            className="group block rounded-lg bg-white p-6 shadow-md hover:shadow-xl transition-all border border-gray-200 hover:border-green-500"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-7 w-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-green-700">
                  Pay
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  Make payments for lessons
                </p>
              </div>
            </div>
          </a>

          <a
            href="/parents/payments"
            className="group block rounded-lg bg-white p-6 shadow-md hover:shadow-xl transition-all border border-gray-200 hover:border-green-500"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-7 w-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-green-700">
                  Payments
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  View your payment history
                </p>
              </div>
            </div>
          </a>
          <a
            href="/parents/students"
            className="group block rounded-lg bg-white p-6 shadow-md hover:shadow-xl transition-all border border-gray-200 hover:border-green-500"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-sky-600 text-white shadow-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-7 w-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-green-700">
                  Students
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  View and manage your children
                </p>
              </div>
            </div>
          </a>
          <a
            href="/parents/lessons"
            className="group block rounded-lg bg-white p-6 shadow-md hover:shadow-xl transition-all border border-gray-200 hover:border-green-500"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-rose-500 text-white shadow-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-7 w-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-green-700">
                  Lessons
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  See upcoming and past lessons
                </p>
              </div>
            </div>
          </a>
          <a
            href="/get-tutor"
            className="group block rounded-lg bg-white p-6 shadow-md hover:shadow-xl transition-all border border-gray-200 hover:border-green-500"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 text-white shadow-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-7 w-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-green-700">
                  Apply
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  Apply for another student
                </p>
              </div>
            </div>
          </a>
          <a
            href="/parents/classes"
            className="group block rounded-lg bg-white p-6 shadow-md hover:shadow-xl transition-all border border-gray-200 hover:border-green-500"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 text-white shadow-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-7 w-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-green-700">
                  Classes
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  Manage your children's classes
                </p>
              </div>
            </div>
          </a>

          <a
            href="/parents/guide"
            className="group block rounded-lg bg-white p-6 shadow-md hover:shadow-xl transition-all border border-gray-200 hover:border-green-500"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-7 w-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-green-700">
                  Guide
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  Learn how it all works
                </p>
              </div>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
