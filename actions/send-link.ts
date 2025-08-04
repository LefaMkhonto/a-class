"use server";

import { getXataClient } from "@/src/xata";
import { sendLinkSchema } from "@/validation/send-link";
import { reSplitAlphaNumeric } from "@tanstack/react-table";

const xata = getXataClient();

export const sendLink = async (values: any) => {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const validatedFields = sendLinkSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid fields!" };
  }

  if (validatedFields.success) {
    const { Link, Students } = validatedFields.data;
    const classInfo = await xata.db.classes.read(values.classID);

    // Map through Students (array of student ids) and fetch their info
    const studentInfos = await Promise.all(
      Students.map((studentId: string) => xata.db.students.read(studentId))
    );

    // Filter out any null results (in case some students are not found)
    const validStudentInfos = studentInfos.filter(Boolean);

    // Map to get the email_for_lesson from each student
    const studentEmails = validStudentInfos.map(
      (student: any) => student.email_for_lesson
    );

    console.log("Student Emails:", studentEmails);

    // send an email to the student emails

    return { success: true };
  } else {
    return { error: "Apllication error" };
  }
};
