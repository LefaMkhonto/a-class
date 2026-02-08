import { NextResponse } from "next/server";
import { db } from "@/src/db";
import { eq, and } from "drizzle-orm";
import {
  tutors,
  subjects,
  classes,
  studentLessonMembership,
  profiles,
  varsity,
  degrees,
} from "@/src/db/schema";

export async function GET(request: Request) {
  try {
    const tutorData = await db.query.tutors.findMany();

    const updatedTutor = await Promise.all(
      tutorData?.map(async (tutor: any) => {
        const status = tutor.applying === true ? "Applying" : "Tutoring";
        const subjectLabels = await Promise.all(
          tutor.subjects?.map(async (subjectId: any) => {
            const subjectTitle = await db.query.subjects.findFirst({
              where: eq(subjects.id, subjectId),
            });

            const classesList = await db.query.classes.findMany({
              where: and(
                eq(classes.subject, subjectId),
                eq(classes.tutor_id, tutor.id),
              ),
            });

            const isAssigned = classesList.length > 0;

            let color: string;
            if (isAssigned) {
              const memberships = await Promise.all(
                classesList.map(async (cls: any) => {
                  const allMemberships =
                    await db.query.studentLessonMembership.findMany({
                      where: and(
                        eq(studentLessonMembership.classes_id, cls.id),
                        eq(studentLessonMembership.tutor_id, tutor.id),
                      ),
                    });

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
                }),
              );

              // Flatten the memberships array
              return memberships.flat();

              // map through each of the classes for each grade and get the membership
            } else {
              if (tutor.applying === true) {
                color = "text-black";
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
          }) || [],
        );

        const flatSubjectLabels = subjectLabels.flat();
        const varsityTitle = await db.query.varsity.findFirst({
          where: eq(varsity.value, tutor.varsity),
        });

        const degreeTitle = await db.query.degrees.findFirst({
          where: eq(degrees.value, tutor.degree),
        });

        const userInfo = tutor.profile_id
          ? await db.query.profiles.findFirst({
              where: eq(profiles.id, tutor.profile_id),
            })
          : null;

        return {
          ...tutor,
          status,
          subjectLabels: flatSubjectLabels,
          tutor_name:
            userInfo?.name && userInfo?.surname
              ? `${userInfo.name} ${userInfo.surname}`
              : userInfo?.name || null,
          varsityTitle: varsityTitle?.label,
          degreeTitle: degreeTitle?.label,
        };
      }),
    );

    return NextResponse.json({ success: true, data: updatedTutor });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
