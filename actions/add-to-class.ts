"use server";

import * as z from "zod";
import { getTutorSchema } from "@/validation/get-tutor";
import { getXataClient } from "@/src/xata";
import { error } from "console";
import { becomeTutorSchema } from "@/validation/become-tutor";
import { XataFile } from "@xata.io/client";
import { AddToClassSchema } from "@/validation/add-to-class";
const xata = getXataClient();

export const addToClass = async (values: any) => {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const validatedFields = AddToClassSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid fields!" };
  }

  if (validatedFields.success) {
    const { Class } = validatedFields.data;

    const existingClass = await xata.db.classes.read(Class);
    const inClass = existingClass?.student_ids?.some(
      (student_id) => student_id === values.ID
    );

    if (!inClass) {
      const updatedStudentIds = [
        ...(existingClass?.student_ids || []),
        values.ID,
      ];

      const createMembership = existingClass
        ? await xata.db.student_lesson_membership.create({
            student: values.ID,
            classes: Class,
            tutor: existingClass.tutor,
          })
        : null;

      const updateClasses = await xata.db.classes.update(Class, {
        student_ids: updatedStudentIds,
      });
      const existingStudent = await xata.db.students.read(values.ID);
      const hasSubject =
        existingStudent?.subjects && existingClass?.subject
          ? existingStudent?.subjects?.some(
              (subject_id) => subject_id === existingClass.subject
            )
          : null;
      if (!hasSubject && existingClass?.subject) {
        const updatedSubjectIds = [
          ...(existingStudent?.subjects || []),
          existingClass.subject,
        ];
        const updateStudent = await xata.db.students.update(values.ID, {
          subjects: updatedSubjectIds,
        });
      }
      const updateStudent = await xata.db.students.update(values.ID, {
        status: "awaiting payment",
      });
    } else {
      return { error: "Student is already in the class" };
    }

    return { success: true };
  } else {
    return { error: "Apllication error" };
  }
};
