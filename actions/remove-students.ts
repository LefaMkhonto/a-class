"use server";

import { db } from "@/src/db";
import { removeStudentsSchema } from "@/validation/remove-students";
import { eq, and } from "drizzle-orm";
import { classes, studentLessonMembership } from "@/src/db/schema";

export const removeStudents = async (values: any) => {
  const validatedFields = removeStudentsSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid fields!" };
  }

  if (validatedFields.success) {
    try {
      const { Students } = validatedFields.data;

      // Get class info
      const classInfo = await db.query.classes.findFirst({
        where: eq(classes.id, values.classID),
      });

      if (!classInfo) {
        return { error: "Class not found!" };
      }

      // Remove each student
      await Promise.all(
        Students.map(async (studentId: string) => {
          try {
            // Get membership
            const membership = await db.query.studentLessonMembership.findFirst(
              {
                where: and(
                  eq(studentLessonMembership.student_id, studentId),
                  eq(studentLessonMembership.classes_id, classInfo.id),
                ),
              },
            );

            if (!membership) {
              console.warn(
                `Membership for student ID ${studentId} in class ${classInfo.id} not found.`,
              );
              return null;
            }

            // Remove student from class student_ids array
            if (classInfo.student_ids && Array.isArray(classInfo.student_ids)) {
              const updatedStudents = classInfo.student_ids.filter(
                (id: string) => id !== studentId,
              );

              await db
                .update(classes)
                .set({
                  student_ids: updatedStudents,
                })
                .where(eq(classes.id, values.classID))
                .returning();
            }

            // Delete membership
            await db
              .delete(studentLessonMembership)
              .where(eq(studentLessonMembership.id, membership.id))
              .returning();
          } catch (error) {
            console.error(`Error processing student ${studentId}:`, error);
          }
        }),
      );

      return { success: true };
    } catch (error: any) {
      console.error("Error removing students:", error);
      return { error: error.message || "An error occurred" };
    }
  } else {
    return { error: "Application error" };
  }
};
