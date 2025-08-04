import { NextResponse } from "next/server";
import { getXataClient } from "@/src/xata";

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

    const tutor = await xata.db.tutors.filter({ user: user_id }).getFirst();

    const classes = tutor
      ? await xata.db.classes
          .filter({
            tutor: tutor.id,
          })
          .getAll()
      : null;

    const updatedClasses =
      classes &&
      (await Promise.all(
        classes?.map(async (classes: any) => {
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

              const membership = await xata.db.student_lesson_membership
                .filter({
                  student: student,
                  classes: classes.id,
                })
                .getFirst();

              let color = "text-red-500"; // Default to red if no memberships found

              if (membership?.number_of_lessons_booked) {
                if (
                  membership.number_of_lessons_booked > 0 &&
                  membership.number_of_lessons_booked !==
                    membership.number_of_lessons_comp
                ) {
                  color = "text-green-500"; // Green if lessons booked and completed match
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
      ));
    const flattenedMemberships = updatedClasses && updatedClasses.flat();

    return NextResponse.json({ success: true, data: flattenedMemberships });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
