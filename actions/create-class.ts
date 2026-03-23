"use server";

import * as z from "zod";
import { CreateClassSchema } from "@/validation/create-class";
import { db } from "@/src/db";
import { classes, tutors } from "@/src/db/schema";
import { eq } from "drizzle-orm";

export const createClass = async (values: any) => {
  const validatedFields = CreateClassSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid fields!" };
  }

  if (validatedFields.success) {
    const { Grade, Subject, SpecialCase, PriceOverride, TutorHourlyRate } =
      validatedFields.data;
    const priceOverrideValue = PriceOverride ? Number(PriceOverride) : 0;
    const tutorHourlyRateValue = TutorHourlyRate
      ? Number(TutorHourlyRate)
      : null;

    try {
      // Check if class already exists with same grade and subject for this tutor
      const existingClass = await db.query.classes.findFirst({
        where: (cls, { and, eq }) =>
          and(
            eq(cls.tutor_id, values.ID),
            eq(cls.grade, Number(Grade)),
            eq(cls.subject, Subject),
          ),
      });

      if (!existingClass) {
        // Get tutor to check subjects
        const existingTutor = await db.query.tutors.findFirst({
          where: eq(tutors.id, values.ID),
        });

        if (existingTutor) {
          // Check if tutor already has this subject
          const hasSubject = existingTutor.subjects?.some(
            (subject_id: string) => subject_id === Subject,
          );

          if (!hasSubject) {
            // Add subject to tutor's subjects
            const updatedSubjects = [
              ...(existingTutor.subjects || []),
              Subject,
            ];
            await db
              .update(tutors)
              .set({
                subjects: updatedSubjects,
              })
              .where(eq(tutors.id, values.ID))
              .returning();
          }
        }

        // Create the class
        await db
          .insert(classes)
          .values({
            grade: Number(Grade),
            subject: Subject,
            tutor_id: values.ID,
            special_case: SpecialCase || "",
            price_override: priceOverrideValue,
            tutor_hourly_rate_override: tutorHourlyRateValue,
          })
          .returning();
      } else {
        return {
          error:
            "Tutor already assigned to a class with this grade and subject",
        };
      }

      return { success: true };
    } catch (error: any) {
      console.error("Error creating class:", error);
      return { error: error.message || "An error occurred" };
    }
  } else {
    return { error: "Application error" };
  }
};
