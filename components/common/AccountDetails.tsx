"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import * as React from "react";
import { signOut } from "@/actions/sign-out";
import { useRouter } from "next/navigation";

interface AccountDetailsProps {
  email: string | undefined | null;
  name: string | undefined | null;
  surname: string | undefined | null;
}

export default function AccountDetails(props: AccountDetailsProps) {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center w-full">
      <div className="flex flex-col justify-center items-center rounded-lg p-6 md:p-8 bg-white shadow-md border border-gray-200 w-full max-w-3xl">
        <div className="flex flex-col w-full mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Username</h2>
          <div className="flex items-center gap-4 flex-wrap">
            <Input
              placeholder={props.name + " " + props.surname}
              disabled
              className="flex-1 min-w-[200px] bg-gray-50"
            />
            <Button
              asChild
              className="bg-green-600 hover:bg-green-700 font-semibold"
            >
              <Link href="/account-details/change-username">Change</Link>
            </Button>
          </div>
        </div>

        <div className="flex flex-col w-full mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Password</h2>
          <div className="flex items-center gap-4 flex-wrap">
            <Input
              placeholder="********"
              className="flex-1 min-w-[200px] bg-gray-50"
              disabled
            />
            <Button
              className="bg-green-600 hover:bg-green-700 font-semibold"
              onClick={async () => {
                await signOut({ redirect: false }); // prevent automatic redirect
                router.push("/reset");
              }}
            >
              Change
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mt-2 w-full justify-center">
          <Button
            variant="outline"
            className="border-red-600 text-red-600 hover:bg-red-50 hover:text-red-700 w-full font-semibold"
            onClick={() => {
              signOut();
            }}
          >
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
}
