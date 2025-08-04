"use server";

import { getXataClient } from "@/src/xata";

const xata = getXataClient();

export const approveTutor = async (values: any) => {
  try {
    // Ensure values.tutor_ids exists and is an array
    if (!Array.isArray(values)) {
      throw new Error("Invalid tutor_ids provided");
    }

    // Map through tutor_ids and update the status column
    await Promise.all(
      values.map(async (tutorId: string) => {
        await xata.db.tutors.update(tutorId, {
          applying: false, // Set applying to false
        });
      })
    );

    return { success: true };
  } catch (err) {
    console.error("Error approving tutors:", err);
    return { success: false, error: err };
  }
};
