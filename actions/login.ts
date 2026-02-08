"use server";

import * as z from "zod";
import { loginSchema } from "@/validation/login";
import { createClient } from "@/lib/supabase/server";

export const validateLogin = async (values: z.infer<typeof loginSchema>) => {
  const validatedFields = loginSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Validation failed" };
  }

  const { Email, Password } = validatedFields.data;

  try {
    const supabase = await createClient();

    const { data, error } = await supabase.auth.signInWithPassword({
      email: Email.toLowerCase(),
      password: Password,
    });

    if (error) {
      if (error.message.includes("Email not confirmed")) {
        return { error: "Please verify your email before logging in" };
      }
      return { error: "Invalid credentials" };
    }

    if (!data.user) {
      return { error: "Login failed" };
    }

    return { success: true };
  } catch (error: any) {
    console.error("Login error:", error);
    return { error: error.message || "An error occurred during login" };
  }
};
