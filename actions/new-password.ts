"use server";

import * as z from "zod";
import { newPasswordSchema } from "@/validation/reset-password";
import { createClient } from "@/lib/supabase/server";

export const newPassword = async (
  values: z.infer<typeof newPasswordSchema>
) => {
  const validatedFields = newPasswordSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid fields!" };
  }

  const { Password } = validatedFields.data;

  try {
    const supabase = await createClient();

    const { error } = await supabase.auth.updateUser({
      password: Password,
    });

    if (error) {
      return { error: error.message };
    }

    return { success: "Password updated successfully" };
  } catch (error: any) {
    console.error("Error updating password:", error);
    return { error: error.message || "An error occurred" };
  }
};
