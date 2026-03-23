"use server";

import { db } from "@/src/db";
import { students } from "@/src/db/schema";
import { inArray, eq } from "drizzle-orm";
import { ApproveStudentsListSchema } from "@/validation/approve-student";

const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";

export const approveStudent = async (values: any) => {
  try {
    // Ensure values is an array
    if (!Array.isArray(values)) {
      throw new Error("Invalid format: expected an array");
    }

    // Validate input data
    const validatedData = ApproveStudentsListSchema.safeParse(values);
    if (!validatedData.success) {
      throw new Error("Invalid student data provided");
    }

    const approvalData = validatedData.data;
    const studentIds = approvalData.map((item) => item.id);

    // Update applying to false and special_case for all students
    const updatePromises = approvalData.map((item) =>
      db
        .update(students)
        .set({
          applying: false,
          special_case: item.special_case || "",
        })
        .where(eq(students.id, item.id))
        .returning(),
    );

    await Promise.all(updatePromises);

    const approvedStudents = await db.query.students.findMany({
      where: inArray(students.id, studentIds),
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
