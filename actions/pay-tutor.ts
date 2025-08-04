"use server";

import { getXataClient } from "@/src/xata";
import { PayTutorSchema } from "@/validation/pay-tutor";
import { reSplitAlphaNumeric } from "@tanstack/react-table";

const xata = getXataClient();

export const payTutor = async (values: any) => {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const validatedFields = PayTutorSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid fields!" };
  }

  if (validatedFields.success) {
    const { Amount } = validatedFields.data;
    const classInfo = await xata.db.classes.read(values.classID);

    if (!classInfo) {
      return { error: "Class not found!" };
    }

    const { completed_lessons, subject, grade } = classInfo;

    const subjectInfo = subject ? await xata.db.subjects.read(subject) : null;

    if (!subjectInfo) {
      return { error: "Subject not found!" };
    }
    const numericAmount = Number(Amount);
    const numericGrade = Number(grade);

    if (isNaN(numericAmount)) {
      return { error: "Invalid amount value" };
    }

    // Ensure all required fields match PaymentsRecord and types are correct

    const payments = await xata.db.payments_made.create({
      amount: numericAmount,
      completed_lessons: classInfo.completed_lessons,
      subject: subjectInfo.label,
      grade: numericGrade,
      tutor: values.ID,
    });

    return { success: true };
  } else {
    return { error: "Apllication error" };
  }
};
