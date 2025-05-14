"use server";

import { getXataClient } from "@/src/xata";
import { PayTutorSchema } from "@/validation/pay-tutor";

const xata = getXataClient();

export const payTutor = async (values: any) => {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const validatedFields = PayTutorSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid fields!" };
  }

  if (validatedFields.success) {
    const { Amount } = validatedFields.data;

    const payment = await xata.db.payments.create({
      amount: Number(Amount),
      tutor: values.ID,
    });

    return { success: true };
  } else {
    return { error: "Apllication error" };
  }
};
