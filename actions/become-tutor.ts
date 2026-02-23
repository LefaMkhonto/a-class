"use server";

import * as z from "zod";
import { becomeTutorSchema } from "@/validation/become-tutor";
import { db } from "@/src/db";
import { tutors } from "@/src/db/schema";
import { eq } from "drizzle-orm";
import {
  uploadFileToSupabase,
  deleteFileFromSupabase,
} from "@/src/lib/storage";

export const becomeTutor = async (values: any) => {
  const validatedFields = becomeTutorSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid fields!" };
  }

  if (validatedFields.success) {
    const { Degree, Varsity, StateOfStudy, Subject, MatricResults } =
      validatedFields.data;

    try {
      // Check if tutor application already exists
      const existingTutorApplication = await db.query.tutors.findFirst({
        where: eq(tutors.profile_id, values.userID),
      });

      // Upload PDF file to Supabase Storage
      let matricResultsUrl: string | null = null;
      if (values.PDFFile) {
        try {
          // Delete old matric results file if resubmitting and it exists
          if (existingTutorApplication?.matric_results) {
            try {
              await deleteFileFromSupabase(
                existingTutorApplication.matric_results,
              );
            } catch (deleteError) {
              console.warn(
                "Warning: Failed to delete old matric results file:",
                deleteError,
              );
              // Continue with upload even if deletion fails
            }
          }

          matricResultsUrl = await uploadFileToSupabase(
            values.PDFFile,
            `matric-results-${values.userID}-${Date.now()}.pdf`,
            values.userID,
          );
        } catch (uploadError) {
          console.error("File upload error:", uploadError);
          return { error: "Failed to upload PDF file" };
        }
      }

      if (!existingTutorApplication) {
        // Create new tutor application
        await db
          .insert(tutors)
          .values({
            profile_id: values.userID,
            degree: Degree,
            applying: true,
            state_of_study: StateOfStudy,
            subjects: Array.isArray(Subject) ? Subject : [Subject],
            varsity: Varsity,
            matric_results: matricResultsUrl,
          })
          .returning();
      } else if (existingTutorApplication.applying === true) {
        // Update existing application
        await db
          .update(tutors)
          .set({
            applying: true,
            degree: Degree,
            state_of_study: StateOfStudy,
            subjects: Array.isArray(Subject) ? Subject : [Subject],
            varsity: Varsity,
            matric_results: matricResultsUrl,
          })
          .where(eq(tutors.id, existingTutorApplication.id))
          .returning();
      } else {
        return {
          error: "You are already a tutor",
        };
      }

      return { success: true };
    } catch (error: any) {
      console.error("Error in becomeTutor:", error);
      return { error: error.message || "An error occurred" };
    }
  } else {
    return { error: "Application error" };
  }
};
