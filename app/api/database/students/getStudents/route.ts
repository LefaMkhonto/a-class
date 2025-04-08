import { NextResponse } from "next/server";
import { getXataClient } from "@/src/xata";

const xata = getXataClient();

export async function GET(request: Request) {
  try {
    const studentsData = await xata.db.students
      .select(["id", "subjects", "school", "student_name", "status"])
      .getAll();

    const updatedStudents = await Promise.all(
      studentsData?.map(async (student: any) => {
        const subjectLabels = await Promise.all(
          student.subjects?.map(async (subject: any) => {
            const subjectTitle = await xata.db.subjects.read(subject);
            return subjectTitle?.label || null;
          }) || []
        );
        return { ...student, subjectLabels };
      })
    );

    return NextResponse.json({ success: true, data: updatedStudents });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
