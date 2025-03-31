"use server";

import * as z from "zod";
import bcrypt from "bcryptjs";
import { signupSchema } from "@/validation/sign-up";
import { generateVerificationToken } from "@/lib/tokens";
import { getXataClient } from "@/src/xata";
const xata = getXataClient();

export const signup = async (values: z.infer<typeof signupSchema>) => {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";

  const validatedFields = signupSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid fields!" };
  }

  const { Email, Password, Name, Surname, Number } = validatedFields.data;
  const hashedPassword = await bcrypt.hash(Password, 10);

  const res = await fetch(
    `${baseUrl}/api/database/user/getUserByEmail?email=${Email.toLowerCase()}`
  );
  const data = await res.json();

  if (data.success != true) {
    console.error("Error:", data.error);
  }

  const existingUsers = data.data;

  if (existingUsers) {
    return { error: "Email already in use!" };
  } else {
    const res = await fetch(
      `${baseUrl}/api/database/user/createUser?email=${Email.toLowerCase()}&password=${hashedPassword}&name=${Name}&surname=${Surname}&number=${Number}`
    );
    const data = await res.json();
    if (data.success != true) {
      console.error("Error:", data.error);
    }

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
  }
};
