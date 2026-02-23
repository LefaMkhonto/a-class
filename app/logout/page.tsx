"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "@/actions/sign-out";

export default function Logout() {
  const router = useRouter();

  useEffect(() => {
    signOut();
  }, [router]);

  return <div>Logging out...</div>;
}
