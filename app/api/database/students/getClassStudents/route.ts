import { NextResponse } from "next/server";
import { db } from "@/src/db";
import { eq } from "drizzle-orm";
import { classes, students } from "@/src/db/schema";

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
        ? students_ids
            ?.filter((id: any) => id && typeof id === "string" && id.trim())
            .map(async (student_id: any) => {
              const student = await db.query.students.findFirst({
                where: eq(students.id, student_id),
              });

              return { id: student_id, student_name: student?.student_name };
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
