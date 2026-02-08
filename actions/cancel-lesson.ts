"use server";

import { db } from "@/src/db";
import { studentLessonMembership, classes } from "@/src/db/schema";
import { eq } from "drizzle-orm";

export const cancelLesson = async (values: any) => {
  // Ensure values is an array of membership IDs
  if (!Array.isArray(values)) {
    throw new Error("Invalid membership IDs provided");
  }

  try {
    const results = await Promise.all(
      values.map(async (membershipID: string) => {
        try {
          // Get membership
          const membership = await db.query.studentLessonMembership.findFirst({
            where: eq(studentLessonMembership.id, membershipID),
          });

          if (!membership) {
            return { error: "Membership not found!" };
          }

          const studentId = membership.student_id;
          const classId = membership.classes_id;

          // Get class info
          const classInfo = await db.query.classes.findFirst({
            where: eq(classes.id, classId),
          });

          if (!classInfo) {
            return { error: "Class not found!" };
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
              .where(eq(classes.id, classId))
              .returning();
          }

          // Delete membership
          await db
            .delete(studentLessonMembership)
            .where(eq(studentLessonMembership.id, membershipID))
            .returning();

          // TODO: Add section to refund money if applicable

          return { success: true };
        } catch (error) {
          console.error(`Error processing membership ${membershipID}:`, error);
          return { error: error };
        }
      }),
    );

    return { success: true };
  } catch (err) {
    console.error("Error canceling lessons:", err);
    return { success: false, error: err };
  }
};
