"use server";

import * as z from "zod";
import { getTutorSchema } from "@/validation/get-tutor";
import { getXataClient } from "@/src/xata";
import { error } from "console";
const xata = getXataClient();

export const getTutor = async (values: z.infer<typeof getTutorSchema>) => {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const validatedFields = getTutorSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid fields!" };
  }

  if (validatedFields.success) {
    const { LessonEmail, StudentName, School, Subject, StartDate } =
      validatedFields.data;
    const res = await fetch(
      `${baseUrl}/api/database/tutors/getTutor?email=${LessonEmail.toLowerCase()}&name=${StudentName}&school=${School}&subjects=${Subject}&date=${StartDate}`
    );
    const data = await res.json();
    if (data.success != true) {
      console.error("Error:", data.error);
      return { error: "Application error" };
    }
    return { success: true };
  } else {
    return { error: "Apllication error" };
  }
};
