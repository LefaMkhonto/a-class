"use server";

import { RequestLessonSchema } from "@/validation/request-lesson";
import { db } from "@/src/db";
import { students } from "@/src/db/schema";
import { eq } from "drizzle-orm";

export const requestLesson = async (values: any) => {
  const validatedFields = RequestLessonSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid fields!" };
  }

  try {
    const { Student, Subject } = validatedFields.data;
    const existingStudent = await db.query.students.findFirst({
      where: eq(students.id, Student),
    });

    if (!existingStudent) {
      return { error: "Student not found" };
    }

    const hasSubject =
      existingStudent?.subjects && Subject
        ? existingStudent?.subjects?.some(
            (subject_id: any) => subject_id === Subject
          )
        : null;

    if (!hasSubject && Subject) {
      const updatedSubjectIds = [...(existingStudent?.subjects || []), Subject];
      await db
        .update(students)
        .set({
          applying: true,
          subjects: updatedSubjectIds,
        })
        .where(eq(students.id, Student));
      return { success: true };
    } else {
      return {
        error: "Student has already been enrolled for the subject",
      };
    }
  } catch (error: any) {
    console.error("Error in requestLesson:", error);
    return { error: error.message || "An error occurred" };
  }
};
