"use server";

import * as z from "zod";
import { getTutorSchema } from "@/validation/get-tutor";
import { getXataClient } from "@/src/xata";
import { error } from "console";
import { becomeTutorSchema } from "@/validation/become-tutor";
import { XataFile } from "@xata.io/client";
const xata = getXataClient();

export const becomeTutor = async (values: any) => {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const validatedFields = becomeTutorSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid fields!" };
  }

  if (validatedFields.success) {
    const { Degree, Varsity, StateOfStudy, Subject, MatricResults } =
      validatedFields.data;

    const existingTutorApplication = await xata.db.tutors
      .filter({
        user: values.userID,
      })
      .getFirst();

    if (!existingTutorApplication) {
      const becomeTutor = await xata.db.tutors.create({
        degree: Degree,
        status: "applying",
        state_of_study: StateOfStudy,
        subjects: Subject,
        varsity: Varsity,
        matric_results: {
          name: values.PDFFile.name,
          mediaType: values.PDFFile.type,
          base64Content: values.Base64,
        },
        user: values.userID,
      });
    } else if (
      existingTutorApplication &&
      existingTutorApplication.status === "applying"
    ) {
      const updateTutor = await xata.db.tutors.update(
        existingTutorApplication.id,
        {
          status: "applying",
          degree: Degree,
          state_of_study: StateOfStudy,
          subjects: Subject,
          varsity: Varsity,
          matric_results: {
            name: values.PDFFile.name,
            mediaType: values.PDFFile.type,
            base64Content: values.Base64,
          },
        }
      );
    } else {
      return {
        error: "You area already a tutor",
      };
    }

    return { success: true };
  } else {
    return { error: "Apllication error" };
  }
};
