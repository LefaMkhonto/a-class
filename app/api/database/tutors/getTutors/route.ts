import { NextResponse } from "next/server";
import { getXataClient } from "@/src/xata";
import { getUserByEmail } from "@/data/user";

const xata = getXataClient();

export async function GET(request: Request) {
  try {
    const tutorData = await xata.db.tutors
      .select(["id", "subjects", "varsity", "degree", "user", "applying"])
      .getAll();

    let status = "enrolled";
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

            let color: string;
            if (isAssigned) {
              const memberships = await Promise.all(
                classes.map(async (cls: any) => {
                  const allMemberships = await xata.db.student_lesson_membership
                    .filter({
                      classes: cls.id,
                      tutor: tutor.id,
                    })
                    .getAll();

                  if (allMemberships.length > 0) {
                    // this will establish if they have a student in their class
                    color = "text-green-500";
                  } else if (allMemberships.length === 0) {
                    color = "text-blue-500";
                  }

                  return {
                    id: subjectTitle?.id,
                    label: " " + subjectTitle?.label || null,
                    color: color,
                    grade: cls.grade,
                  };
                })
              );

              // Flatten the memberships array
              return memberships.flat();

              // map through each of the classes for each grade and get the membership
            } else {
              if (tutor.applying === true) {
                color = "text-black";
                status = "applying";
              } else {
                color = "text-red-500";
              }
              return {
                id: subjectTitle?.id,
                label: " " + subjectTitle?.label || null,
                color: color,
                grade: null,
              };
            }
          }) || []
        );

        const flatSubjectLabels = subjectLabels.flat();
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
          status,
          subjectLabels: flatSubjectLabels,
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
