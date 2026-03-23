"use server";

import * as z from "zod";
import { signupSchema } from "@/validation/sign-up";
import { createClient } from "@/lib/supabase/server";
import { createToken } from "@/src/graphql/mutations/create-client-token";
import { db } from "@/src/db";
import { profiles } from "@/src/db/schema";

export const signup = async (values: z.infer<typeof signupSchema>) => {
  const validatedFields = signupSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid fields!" };
  }

  const { Email, Password, Name, Surname, Number } = validatedFields.data;

  try {
    const supabase = await createClient();

    // Sign up with Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: Email.toLowerCase(),
      password: Password,
      options: {
        emailRedirectTo: `${process.env.NEXTAUTH_URL || "http://localhost:3000"}/auth/callback`,
        data: {
          name: Name,
          surname: Surname,
          phone_number: Number,
        },
      },
    });

    if (authError) {
      if (authError.message.includes("already registered")) {
        return { error: "Email already in use!" };
      }
      return { error: authError.message };
    }

    if (!authData.user) {
      return { error: "Failed to create user" };
    }

    // Create TradeSafe token
    const createdToken = (await createToken({
      givenName: Name,
      familyName: Surname,
      email: Email.toLowerCase(),
    })) as { tokenCreate: { id: string } };

    const tradeSafeToken = createdToken.tokenCreate.id;

    // Create profile in profiles table
    await db.insert(profiles).values({
      id: authData.user.id,
      email: Email.toLowerCase(),
      name: Name,
      surname: Surname,
      phone_number: parseInt(Number),
      first_time: true,
      tradesafe_token: tradeSafeToken,
    });

    return { success: "Confirmation email sent", tradeSafeToken };
  } catch (error: any) {
    console.error("Signup error:", error);

    // Handle database duplicate key constraint violations
    if (error.code === "23505") {
      if (error.cause?.constraint_name === "profiles_email_unique") {
        return { error: "Email already in use!" };
      }
      if (error.cause?.constraint_name === "profiles_phone_number_unique") {
        return { error: "Phone number already in use!" };
      }
    }

    if (error.message?.includes("duplicate key")) {
      return { error: "This information is already in use!" };
    }

    return { error: error.message || "An error occurred during signup" };
  }
};
