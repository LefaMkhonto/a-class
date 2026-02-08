"use server";

import { db } from "@/src/db";
import { tutors } from "@/src/db/schema";
import { eq, inArray } from "drizzle-orm";

export const approveTutor = async (values: any) => {
  try {
    // Ensure values is an array
    if (!Array.isArray(values)) {
      throw new Error("Invalid tutor_ids provided");
    }

    // Update applying to false for all tutors in the array
    await db
      .update(tutors)
      .set({
        applying: false,
      })
      .where(inArray(tutors.id, values))
      .returning();

    return { success: true };
  } catch (err) {
    console.error("Error approving tutors:", err);
    return { success: false, error: err };
  }
};
