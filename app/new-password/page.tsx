import { Metadata } from "next";
import NewPasswordForm from "@/components/forms/new-password-form";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "New Password",
};

export default async function NewPasswordPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="flex items-center gap-2 text-green-700 hover:text-green-800 mb-6 font-medium"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Home
        </Link>
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Set New Password
          </h1>
          <p className="text-gray-600 mt-2">
            Create a strong password for your account
          </p>
        </div>
        <NewPasswordForm />
      </div>
    </div>
  );
}
