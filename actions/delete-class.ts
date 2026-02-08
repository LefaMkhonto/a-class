"use server";

import { db } from "@/src/db";
import { classes, studentLessonMembership } from "@/src/db/schema";
import { eq, inArray } from "drizzle-orm";

export const deleteClass = async (values: any) => {
  try {
    // Ensure values is an array
    if (!Array.isArray(values)) {
      throw new Error("Invalid class ids provided");
    }

    // Fetch class information to check if they have students
    const classesData = await db.query.classes.findMany({
      where: inArray(classes.id, values),
    });

    // Check if any class has student_ids that are not empty
    const hasStudents = classesData.some((classInfo) => {
      return classInfo?.student_ids && classInfo.student_ids.length > 0;
    });

    if (hasStudents) {
      return { error: "Cannot delete classes with enrolled students" };
    } else {
      // Delete all student memberships related to the deleted classes
      await db
        .delete(studentLessonMembership)
        .where(inArray(studentLessonMembership.classes_id, values))
        .returning();

      // Delete the classes
      await db.delete(classes).where(inArray(classes.id, values)).returning();
    }

    return { success: true };
  } catch (err) {
    console.error("Error deleting classes:", err);
    return { success: false, error: err };
  }
};
