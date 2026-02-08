"use server";

import { db } from "@/src/db";
import { students, profiles } from "@/src/db/schema";
import { inArray } from "drizzle-orm";

export const approveStudent = async (values: any) => {
  try {
    // Ensure values is an array
    if (!Array.isArray(values)) {
      throw new Error("Invalid student_ids provided");
    }

    // Update applying to false for all students in the array
    await db
      .update(students)
      .set({
        applying: false,
      })
      .where(inArray(students.id, values))
      .returning();

    await db
      .update(profiles)
      .set({
        tutor: true,
      })
      .where(inArray(profiles.id, values))
      .returning();

    return { success: true };
  } catch (err) {
    console.error("Error approving students:", err);
    return { success: false, error: err };
  }
};
