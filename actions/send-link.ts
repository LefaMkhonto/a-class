"use server";

import { db } from "@/src/db";
import { sendLinkSchema } from "@/validation/send-link";
import { eq } from "drizzle-orm";
import { classes, students } from "@/src/db/schema";

export const sendLink = async (values: any) => {
  const validatedFields = sendLinkSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid fields!" };
  }

  try {
    const { Link, Students } = validatedFields.data;
    const classInfo = await db.query.classes.findFirst({
      where: eq(classes.id, values.classID),
    });

    if (!classInfo) {
      return { error: "Class not found" };
    }

    // Map through Students (array of student ids) and fetch their info
    const studentInfos = await Promise.all(
      Students.map((studentId: string) =>
        db.query.students.findFirst({
          where: eq(students.id, studentId),
        }),
      ),
    );

    // Filter out any null results (in case some students are not found)
    const validStudentInfos = studentInfos.filter(Boolean);

    // Map to get the email_for_lesson from each student
    const studentEmails = validStudentInfos.map(
      (student: any) => student.email_for_lesson,
    );

    // Map to get student names for personalization
    const studentNames = validStudentInfos.map(
      (student: any) => student.student_name || "Student",
    );

    // Send email with lesson link to students
    if (studentEmails.length > 0) {
      await fetch(`http://localhost:3000/api/emails/sendLessonLink`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          emails: studentEmails,
          studentNames,
          link: Link,
          classId: classInfo.id,
        }),
      });
    }

    return { success: true };
  } catch (error: any) {
    console.error("Error in sendLink:", error);
    return { error: error.message || "An error occurred" };
  }
};
