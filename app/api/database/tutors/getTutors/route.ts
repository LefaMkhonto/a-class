import { NextResponse } from "next/server";
import { getXataClient } from "@/src/xata";
import { getUserByEmail } from "@/data/user";

const xata = getXataClient();

export async function GET(request: Request) {
  try {
    const tutorData = await xata.db.tutors
      .select(["id", "subjects", "varsity", "degree", "status", "user"])
      .getAll();

    const updatedTutor = await Promise.all(
      tutorData?.map(async (tutor: any) => {
        const subjectLabels = await Promise.all(
          tutor.subjects?.map(async (subject: any) => {
            const subjectTitle = await xata.db.subjects.read(subject);

            const classes = await xata.db.classes
              .filter({
                subject: subject,
                tutor: tutor.id,
              })
              .getAll();

            const isAssigned = classes.length > 0;

            let color;
            if (isAssigned) {
              const updateTutor = await xata.db.tutors.update(tutor.id, {
                status: "tutoring",
              });
              const memberships = await xata.db.student_lesson_membership
                .filter({
                  classes: classes[0].id,
                  tutor: tutor.id,
                })
                .getAll();

              if (memberships.length > 0) {
                // this will establish if they have a student in their class
                color = "text-green-500";
              } else {
                color = "text-blue-500";
              }
            } else {
              const updateTutor = await xata.db.tutors.update(tutor.id, {
                status: "awaiting class assignment",
              });
              if (tutor.status === "applying") {
                color = "text-black";
              } else {
                color = "text-red-500";
              }
            }

            return {
              id: subjectTitle?.id,
              label: " " + subjectTitle?.label || null,
              color: color,
            };
          }) || []
        );
        const varsityTitle = await xata.db.varsity
          .filter({
            value: tutor.varsiy,
          })
          .getFirst();

        const degreeTitle = await xata.db.degrees
          .filter({
            value: tutor.degree,
          })
          .getFirst();

        const userInfo = tutor.user?.id
          ? await xata.db.nextauth_users.read(tutor.user.id)
          : null;

        return {
          ...tutor,
          subjectLabels,
          tutor_name: userInfo?.name,
          varsityTitle: varsityTitle?.label,
          degreeTitle: degreeTitle?.label,
        };
      })
    );

    return NextResponse.json({ success: true, data: updatedTutor });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
