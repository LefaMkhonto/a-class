"use server";

import * as z from "zod";
import { getTutorSchema } from "@/validation/get-tutor";
import { getXataClient } from "@/src/xata";
import { error } from "console";
import { becomeTutorSchema } from "@/validation/become-tutor";
import { XataFile } from "@xata.io/client";
import { AddToClassSchema } from "@/validation/add-to-class";

const xata = getXataClient();

export const approveStudent = async (values: any) => {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";

  try {
    // // Ensure values.student_ids exists and is an array
    if (!Array.isArray(values)) {
      throw new Error("Invalid student_ids provided");
    }

    // Map through student_ids and update the status column
    await Promise.all(
      values.map(async (studentId: string) => {
        await xata.db.students.update(studentId, {
          status: "awaiting class assignment",
        });
      })
    );

    return { success: true };
  } catch (err) {
    console.error("Error approving students:", err);
    return { success: false, error: err };
  }
};
