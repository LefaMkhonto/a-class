"use server";

import * as z from "zod";
import { loginSchema } from "@/validation/login";
import { generateVerificationToken } from "@/lib/tokens";
import { getXataClient } from "@/src/xata";
import bcrypt from "bcryptjs";
const xata = getXataClient();

export const validateLogin = async (values: z.infer<typeof loginSchema>) => {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const validatedFields = loginSchema.safeParse(values);
  const res = await fetch(
    `${baseUrl}/api/database/user/getUserByEmail?email=${values.Email.toLowerCase()}`
  );
  const data = await res.json();

  if (data.success != true) {
    console.error("Error:", data.error);
  }

  const user = data.data;

  if (validatedFields.success) {
    const { Email, Password } = validatedFields.data;
    if (user && !user?.emailVerified) {
      const response = await fetch(
        `${baseUrl}/api/database/tokens/generateVerificationToken?email=${Email.toLowerCase()}`
      );
      const info = await response.json();

      if (info.success != true) {
        console.error("Error:", info.error);
      }
      const verificationToken = info.data.token;
      await fetch(`${baseUrl}/api/emails/sendVerificationEmail`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token: verificationToken,
          email: Email.toLowerCase(),
        }),
      });
      return { success: "Confirmation email sent" };
    } else if (user && user.password) {
      const passwordsMatch = await bcrypt.compare(Password, user.password);

      if (passwordsMatch) {
        if (user?.first_time === true) {
          await fetch(`${baseUrl}/api/emails/welcome`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: Email.toLowerCase(),
              firstName: user.name,
            }),
          });

          const response = await fetch(
            `${baseUrl}/api/database/user/updateUserWelcome?email=${user.email}`
          );
          const info = await response.json();

          if (info.success != true) {
            console.error("Error:", info.error);
          }
        }

        return {
          success: true,
          email: Email.toLowerCase(),
          password: user.password,
        };
      } else {
        return { error: "Invalid credentials" };
      }
    } else {
      return { error: "Account does not exist" };
    }
  } else {
    return { error: "Validation failed" };
  }
};
