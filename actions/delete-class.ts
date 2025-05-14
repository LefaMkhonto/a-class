"use server";

import { getXataClient } from "@/src/xata";

const xata = getXataClient();

export const deleteClass = async (values: any) => {
  try {
    // Ensure values.class_ids exists and is an array
    if (!Array.isArray(values)) {
      throw new Error("Invalid class ids provided");
    }

    // Map through class ids and update the status column
    await Promise.all(
      values.map(async (classId: string) => {
        await xata.db.classes.delete(classId);
      })
    );

    return { success: true };
  } catch (err) {
    console.error("Error approving tutors:", err);
    return { success: false, error: err };
  }
};
