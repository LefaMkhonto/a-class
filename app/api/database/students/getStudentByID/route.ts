import { NextResponse } from "next/server";
import { getXataClient } from "@/src/xata";
import { sub } from "date-fns";

const xata = getXataClient();

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const user_id = searchParams.get("user_id");

    if (!user_id) {
      return NextResponse.json(
        { success: false, error: "User ID is required" },
        { status: 400 }
      );
    }

    const parent = await xata.db.nextauth_users.read(user_id);

    const students = await xata.db.students
      .filter({
        user: user_id,
      })
      .getAll();

    const updatedStudents = await Promise.all(
      students?.map(async (student: any) => {
        const memberships = await xata.db.student_lesson_membership
          .filter({ student: student.id })
          .getAll();

        const updatedMemberships = await Promise.all(
          memberships.map(async (membership: any) => {
            const cls = await xata.db.classes.read(membership.classes);
            const subject = cls?.subject
              ? await xata.db.subjects.read(cls?.subject)
              : null;
            let status = "Awaiting payment";
            if (
              membership.number_of_lessons_booked >
              membership.number_of_lessons_comp
            ) {
              status = "In class";
            }

            return {
              membership,
              cls,
              subject,
              studentInfo: student,
              student_name: student.student_name,
              grade: cls?.grade,
              subject_label: subject?.label,
              student_id: student.id,
              status: status,
            };
          })
        );

        return updatedMemberships;
      })
    );
    const flattenedMemberships = updatedStudents.flat();

    return NextResponse.json({
      success: true,
      data: { parent, flattenedMemberships },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
