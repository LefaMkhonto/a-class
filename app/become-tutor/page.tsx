import { Metadata } from "next";

import { getCurrentUserEmail } from "@/lib/get-current-user";
import LoginForm from "@/components/forms/LoginForm";
import BecomeTutorForm from "@/components/forms/BecomeTutorForm";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Become a Tutor - A-Class Tutoring",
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
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="bg-green-900 text-white py-8 px-4 md:px-8 shadow-md">
        <div className="max-w-5xl mx-auto">
          <Link href="/">
            <Button
              variant="ghost"
              className="text-white hover:bg-green-800 hover:text-white mb-4 -ml-2"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold text-center">
            Become a{" "}
            <span className="font-serif text-2xl md:text-3xl">A-Class</span>{" "}
            Tutor
          </h1>
          <p className="text-center text-gray-200 mt-2 text-sm md:text-base">
            Join our team of exceptional tutors and make a difference in
            students' lives
          </p>
        </div>
      </div>
      <div className="flex justify-center py-8 px-4">
        <BecomeTutorForm userID={user.id} />
      </div>
    </div>
  );
}
