"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export const signOut = async (options?: { redirect?: boolean }) => {
  const supabase = await createClient();
  await supabase.auth.signOut();

  if (options?.redirect !== false) {
    redirect("/login");
  }
};
