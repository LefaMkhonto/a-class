import { NextResponse } from "next/server";
import { db } from "@/src/db";
import { eq, and } from "drizzle-orm";
import { classes, students, studentLessonMembership } from "@/src/db/schema";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const class_id = searchParams.get("class_id");

    if (!class_id) {
      return NextResponse.json(
        { success: false, error: "Class ID is required" },
        { status: 400 },
      );
    }
    const cls = await db.query.classes.findFirst({
      where: eq(classes.id, class_id),
    });
    const students_ids = cls?.student_ids;

    const updatedStudents = await Promise.all(
      students_ids?.length
        ? students_ids?.filter((id: any) => id && typeof id === 'string' && id.trim()).map(async (student_id: any) => {
            const membership = await db.query.studentLessonMembership.findFirst(
              {
                where: and(
                  eq(studentLessonMembership.student_id, student_id),
                  eq(studentLessonMembership.classes_id, class_id),
                ),
              },
            );
            const student = await db.query.students.findFirst({
              where: eq(students.id, student_id),
            });

            if (
              membership &&
              membership?.number_of_hours_booked >
                membership?.number_of_hours_completed
            ) {
              return { id: student_id, student_name: student?.student_name };
            }

            return null; // Explicitly return null if condition not met
          })
        : [],
    );

    // Filter out nulls
    const filteredStudents = updatedStudents.filter(Boolean);

    return NextResponse.json({ success: true, data: filteredStudents });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
