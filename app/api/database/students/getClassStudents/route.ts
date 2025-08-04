import { NextResponse } from "next/server";
import { getXataClient } from "@/src/xata";
import { sub } from "date-fns";

const xata = getXataClient();

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const class_id = searchParams.get("class_id");

    if (!class_id) {
      return NextResponse.json(
        { success: false, error: "Class ID is required" },
        { status: 400 }
      );
    }
    const cls = await xata.db.classes.read(class_id);
    const students_ids = cls?.student_ids;

    const updatedStudents = await Promise.all(
      students_ids?.length
        ? students_ids?.map(async (student_id: any) => {
            const student = await xata.db.students.read(student_id);

            return { id: student_id, student_name: student?.student_name };
          })
        : []
    );

    // Filter out nulls
    const filteredStudents = updatedStudents.filter(Boolean);

    return NextResponse.json({ success: true, data: filteredStudents });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
