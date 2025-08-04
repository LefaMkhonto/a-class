"use server";

import { getXataClient } from "@/src/xata";
import { error } from "console";

const xata = getXataClient();

export const deleteClass = async (values: any) => {
  try {
    // Ensure values.class_ids exists and is an array
    if (!Array.isArray(values)) {
      throw new Error("Invalid class ids provided");
    }

    // Fetch class information and ensure student_ids is empty
    const classes = await Promise.all(
      values.map(async (classId: string) => {
        return await xata.db.classes.read(classId);
      })
    );

    // Check if any class has student_ids that are not empty
    const hasStudents = classes.some((classInfo) => {
      return classInfo?.student_ids && classInfo.student_ids.length > 0;
    });

    if (hasStudents) {
      return { error: "Cannot delete classes with enrolled students" };
    } else {
      // Map through class ids and update the status column
      await Promise.all(
        values.map(async (classId: string) => {
          await xata.db.classes.delete(classId);

          // Find and delete all student memberships related to the deleted classes
          const memberships = await xata.db.student_lesson_membership
            .filter({
              classes: classId,
            })
            .getAll();

          if (memberships.length > 0) {
            await Promise.all(
              memberships.map(async (membership) => {
                if (membership.id) {
                  await xata.db.student_lesson_membership.delete(membership.id);
                }
              })
            );
          }
        })
      );
    }

    return { success: true };
  } catch (err) {
    console.error("Error approving tutors:", err);
    return { success: false, error: err };
  }
};
