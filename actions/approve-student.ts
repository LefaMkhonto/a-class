"use server";

import { db } from "@/src/db";
import { students } from "@/src/db/schema";
import { inArray } from "drizzle-orm";

const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";

export const approveStudent = async (values: any) => {
  try {
    // Ensure values is an array
    if (!Array.isArray(values)) {
      throw new Error("Invalid student_ids provided");
    }

    // Update applying to false for all students in the array
    await db
      .update(students)
      .set({
        applying: false,
      })
      .where(inArray(students.id, values))
      .returning();

    const approvedStudents = await db.query.students.findMany({
      where: inArray(students.id, values),
    });

    await Promise.all(
      approvedStudents.map(async (student) => {
        if (!student.email_for_lesson) return null;
        try {
          await fetch(`${baseUrl}/api/emails/studentAccepted`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: student.email_for_lesson,
              studentName: student.student_name || "Student",
            }),
          });
        } catch (error) {
          console.error("Error sending student accepted email:", error);
        }
        return null;
      }),
    );

    return { success: true };
  } catch (err) {
    console.error("Error approving students:", err);
    return { success: false, error: err };
  }
};
