"use server";

import * as z from "zod";
import { getTutorSchema } from "@/validation/get-tutor";
import { db } from "@/src/db";
import { students } from "@/src/db/schema";

export const getTutor = async (values: any) => {
  const validatedFields = getTutorSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid fields!" };
  }

  if (validatedFields.success) {
    const { LessonEmail, StudentName, School, Subject, StartDate } =
      validatedFields.data;

    try {
      const now = new Date();

      await db
        .insert(students)
        .values({
          email_for_lesson: LessonEmail.toLowerCase(),
          subjects: Array.isArray(Subject) ? Subject : [Subject],
          school: School,
          student_name: StudentName,
          profile_id: values.userID,
          created_at: now.toISOString(),
          updated_at: now.toISOString(),
        })
        .returning();

      //send an email confirming we have received their application

      return { success: true };
    } catch (error: any) {
      console.error("Error creating student:", error);
      return { error: error.message || "An error occurred" };
    }
  } else {
    return { error: "Application error" };
  }
};
