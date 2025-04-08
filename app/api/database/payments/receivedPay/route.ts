import { NextResponse } from "next/server";
import { getXataClient } from "@/src/xata";

const xata = getXataClient();

export async function GET(request: Request) {
  try {
    const membershipData = await xata.db.student_lesson_membership
      .select([
        "id",
        "number_of_lessons_comp",
        "number_of_lessons_booked",
        "payment_date",
        "student",
        "tutor",
        "amount",
        "classes",
      ])
      .getAll();

    const updatedMembership = await Promise.all(
      membershipData?.map(async (membership: any) => {
        const student = membership.student?.id
          ? await xata.db.students.read(membership.student.id)
          : null;

        const studentInfo = student?.user?.id
          ? await xata.db.nextauth_users.read(student?.user?.id)
          : null;

        const tutor = membership.tutor?.id
          ? await xata.db.tutors.read(membership.tutor.id)
          : null;

        const tutorInfo = tutor?.user?.id
          ? await xata.db.nextauth_users.read(tutor.user.id)
          : null;

        const classes = membership.classes?.id
          ? await xata.db.classes.read(membership.classes.id)
          : null;

        return {
          ...membership,
          updatedStudent: student,
          updatedTutor: tutor,
          tutorInfo,
          studentInfo,
          tutor_name: tutorInfo?.name,
          student_name: studentInfo?.name,
          updatedClasses: classes,
          subject: classes?.subject,
        };
      })
    );

    return NextResponse.json({ success: true, data: updatedMembership });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
