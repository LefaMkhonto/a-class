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

      // Get student info
      const existingStudent = await db.query.students.findFirst({
        where: eq(students.id, values.ID),
      });

      if (!existingStudent) {
        return { error: "Student not found!" };
      }

      // Assumption: empty string means a normal class (no special case).
      const studentSpecialCase = existingStudent.special_case || "";
      const classSpecialCase = existingClass.special_case || "";

      // Special case classes must match the student's special case.
      if (studentSpecialCase !== classSpecialCase) {
        return {
          error:
            "Student special case does not match the selected class special case.",
        };
      }

      if (classSpecialCase && !((existingClass.price_override ?? 0) > 0)) {
        return {
          error: "Special case classes require a price override.",
        };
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

        // Create membership with the class special case and price override.
        if (existingClass.tutor_id) {
          await db
            .insert(studentLessonMembership)
            .values({
              student_id: values.ID,
              classes_id: Class,
              tutor_id: existingClass.tutor_id,
              special_case: classSpecialCase,
              price_override: existingClass.price_override || 0,
            })
            .returning();
        }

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
