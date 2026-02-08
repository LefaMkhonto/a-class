"use server";

import * as z from "zod";
import { AddToClassSchema } from "@/validation/add-to-class";
import { db } from "@/src/db";
import { classes, students, studentLessonMembership } from "@/src/db/schema";
import { eq } from "drizzle-orm";

export const addToClass = async (values: any) => {
  const validatedFields = AddToClassSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid fields!" };
  }

  if (validatedFields.success) {
    try {
      const { Class } = validatedFields.data;

      // Get class info
      const existingClass = await db.query.classes.findFirst({
        where: eq(classes.id, Class),
      });

      if (!existingClass) {
        return { error: "Class not found!" };
      }

      // Check if student is already in class
      const inClass = existingClass.student_ids?.some(
        (student_id: any) => student_id === values.ID,
      );

      if (!inClass) {
        // Add student to class student_ids array
        const updatedStudentIds = [
          ...(existingClass.student_ids || []),
          values.ID,
        ];

        await db
          .update(classes)
          .set({
            student_ids: updatedStudentIds,
          })
          .where(eq(classes.id, Class))
          .returning();

        // Create membership
        if (existingClass.tutor_id) {
          await db
            .insert(studentLessonMembership)
            .values({
              student_id: values.ID,
              classes_id: Class,
              tutor_id: existingClass.tutor_id,
            })
            .returning();
        }

        // Get student info
        const existingStudent = await db.query.students.findFirst({
          where: eq(students.id, values.ID),
        });

        // Add class subject to student subjects if not already there
        if (
          existingStudent &&
          existingClass.subject &&
          !existingStudent.subjects?.includes(existingClass.subject)
        ) {
          const updatedSubjects = [
            ...(existingStudent.subjects || []),
            existingClass.subject,
          ];

          await db
            .update(students)
            .set({
              subjects: updatedSubjects,
            })
            .where(eq(students.id, values.ID))
            .returning();
        }
      } else {
        return { error: "Student is already in the class" };
      }

      return { success: true };
    } catch (error: any) {
      console.error("Error adding student to class:", error);
      return { error: error.message || "An error occurred" };
    }
  } else {
    return { error: "Application error" };
  }
};
