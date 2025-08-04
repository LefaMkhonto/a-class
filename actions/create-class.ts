"use server";

import * as z from "zod";
import { getTutorSchema } from "@/validation/get-tutor";
import { getXataClient } from "@/src/xata";

import { CreateClassSchema } from "@/validation/create-class";
const xata = getXataClient();

export const createClass = async (values: any) => {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const validatedFields = CreateClassSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid fields!" };
  }

  if (validatedFields.success) {
    const { Grade, Subject } = validatedFields.data;

    const existingClass = await xata.db.classes
      .filter({ tutor: values.ID, grade: Number(Grade), subject: Subject })
      .getFirst();

    if (!existingClass) {
      const existingTutor = await xata.db.tutors.read(values.ID);
      const hasSubject = existingTutor?.subjects
        ? existingTutor?.subjects?.some(
            (subject_id: string) => subject_id === Subject
          )
        : null;
      if (!hasSubject) {
        const updatedSubjectIds = [...(existingTutor?.subjects || []), Subject];
        const updateStudent = await xata.db.students.update(values.ID, {
          subjects: updatedSubjectIds,
        });
      }
      const createClass = await xata.db.classes.create({
        grade: Number(Grade),
        subject: Subject,
        tutor: values.ID,
      });
    } else {
      return {
        error: "Tutor already assigned to a class with this grade and subject",
      };
    }

    return { success: true };
  } else {
    return { error: "Apllication error" };
  }
};
