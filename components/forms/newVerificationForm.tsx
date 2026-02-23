"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Suspense } from "react";

export default function NewVerificationForm() {
  return (
    <Suspense>
      <div className="flex items-center justify-center h-screen bg-white">
        <div className="flex flex-col rounded-xl p-4 ring-1 ring-black max-w-[500px] space-y-4">
          <h2 className="text-lg font-semibold">Email Verified!</h2>
          <p className="text-gray-600">
            Your email has been successfully verified. You can now log in to
            your account.
          </p>
          <Button
            className="bg-green-600 text-white hover:bg-green-400"
            asChild
          >
            <Link href="/login">Go to Login</Link>
          </Button>
        </div>
      </div>
    </Suspense>
  );
}
