import { NextResponse } from "next/server";
import { getXataClient } from "@/src/xata";

const xata = getXataClient();

export async function GET(request: Request) {
  try {
    const ClassesData = await xata.db.classes
      .select([
        "id",
        "grade",
        "subject",
        "tutor",
        "completed_lessons",
        "student_ids",
      ])
      .getAll();

    const updatedClasses = await Promise.all(
      ClassesData?.map(async (classes: any) => {
        const tutor = classes.tutor?.id
          ? await xata.db.tutors.read(classes.tutor.id)
          : null;

        const tutorInfo = tutor?.user?.id
          ? await xata.db.nextauth_users.read(tutor.user.id)
          : null;

        const subjectTitle = classes?.subject
          ? await xata.db.subjects.read(classes?.subject)
          : null;

        const student_names = await Promise.all(
          classes.student_ids?.map(async (student: any) => {
            const studentTitle = await xata.db.students.read(student);

            const memberships = await xata.db.student_lesson_membership
              .filter({
                student: student,
                classes: classes.id,
              })
              .getAll();

            let color = "text-red-500"; // Default to red if no memberships found
            if (memberships.length > 0) {
              const membership = memberships[0];
              if (membership.number_of_lessons_booked) {
                if (
                  membership.number_of_lessons_booked > 0 &&
                  membership.number_of_lessons_booked !==
                    membership.number_of_lessons_comp
                ) {
                  color = "text-green-500"; // Green if lessons booked and completed match
                }
              }
            }

            return {
              id: studentTitle?.id,
              name: " " + studentTitle?.student_name || null,
              color: color,
            };
          }) || []
        );

        return {
          ...classes,
          updatedTutor: tutor,
          student_names,
          tutorInfo,
          tutor_id: tutor?.id,
          tutor_name: tutorInfo?.name,
          subjectLable: subjectTitle?.label,
        };
      })
    );

    return NextResponse.json({ success: true, data: updatedClasses });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
