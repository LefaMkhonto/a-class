import { NextResponse } from "next/server";
import { db } from "@/src/db";
import { eq, and } from "drizzle-orm";

// Force dynamic rendering and disable caching
export const dynamic = "force-dynamic";
export const revalidate = 0;
import {
  tutors,
  classes,
  profiles,
  subjects,
  degrees,
  students,
  studentLessonMembership,
} from "@/src/db/schema";
import { format } from "date-fns";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const profile_id = searchParams.get("user_id");

    if (!profile_id) {
      return NextResponse.json(
        { success: false, error: "profile ID is required" },
        { status: 400 },
      );
    }

    const formatTime = (timestamp?: Date | number | null) => {
      if (!timestamp) return null;
      if (timestamp instanceof Date || typeof timestamp === "number") {
        return format(timestamp, "y LLLL do");
      }
      return null;
    };

    const tutor = await db.query.tutors.findFirst({
      where: eq(tutors.profile_id, profile_id),
    });

    const tutorInfo = profile_id
      ? await db.query.profiles.findFirst({
          where: eq(profiles.id, profile_id),
        })
      : null;

    const degreeTitle = tutor?.degree
      ? await db.query.degrees.findFirst({
          where: eq(degrees.value, tutor.degree),
        })
      : null;

    const updated_last_paid_date = formatTime(
      tutor?.last_paid_date ? new Date(tutor.last_paid_date) : null,
    );

    const subjectIds = tutor?.subjects;

    const subjectTitles = subjectIds?.map(async (subjectId: string) => {
      const subject = await db.query.subjects.findFirst({
        where: eq(subjects.id, subjectId),
      });
      return subject?.label;
    });

    const updatedTutorInfo = {
      ...tutor,
      name: tutorInfo?.name || null,
      surname: tutorInfo?.surname || null,
      email: tutorInfo?.email || null,
      phone: tutorInfo?.phone_number || null,
      degreeTitle: degreeTitle?.label,
      updated_last_paid_date,
      subjectTitles: subjectTitles ? await Promise.all(subjectTitles) : [],
      matric_results: tutor?.matric_results || null,
    };

    const classesList = tutor
      ? await db.query.classes.findMany({
          where: eq(classes.tutor_id, tutor.id),
        })
      : null;

    const updatedClasses =
      classesList &&
      (await Promise.all(
        classesList?.map(async (classItem: any) => {
          const tutorData = classItem.tutor_id
            ? await db.query.tutors.findFirst({
                where: eq(tutors.id, classItem.tutor_id),
              })
            : null;

          const tutorInfo = tutorData?.profile_id
            ? await db.query.profiles.findFirst({
                where: eq(profiles.id, tutorData.profile_id),
              })
            : null;

          const subjectTitle = classItem?.subject
            ? await db.query.subjects.findFirst({
                where: eq(subjects.id, classItem.subject),
              })
            : null;

          const degreeTitle = tutorData?.degree
            ? await db.query.degrees.findFirst({
                where: eq(degrees.value, tutorData.degree),
              })
            : null;

          const updated_last_paid_date = formatTime(
            tutorData?.last_paid_date
              ? new Date(tutorData.last_paid_date)
              : null,
          );

          const student_names = await Promise.all(
            classItem.student_ids
              ?.filter((id: any) => id && id.trim())
              .map(async (studentId: any) => {
                const studentTitle = await db.query.students.findFirst({
                  where: eq(students.id, studentId),
                });

                const membership =
                  await db.query.studentLessonMembership.findFirst({
                    where: and(
                      eq(studentLessonMembership.student_id, studentId),
                      eq(studentLessonMembership.classes_id, classItem.id),
                    ),
                  });

                let color = "text-red-500"; // Default to red if no memberships found

                if (membership?.number_of_hours_booked) {
                  if (
                    membership.number_of_hours_booked > 0 &&
                    membership.number_of_hours_booked !==
                      membership.number_of_hours_completed
                  ) {
                    color = "text-green-500"; // Green if lessons booked and completed match
                  }
                }

                return {
                  id: studentTitle?.id,
                  name: " " + studentTitle?.student_name || null,
                  color: color,
                };
              }) || [],
          );

          return {
            ...classItem,
            updatedTutor: tutorData,
            student_names,
            tutorInfo,
            tutor_id: tutorData?.id,
            tutor_name: tutorInfo?.name,
            subjectLable: subjectTitle?.label,
            degreeTitle: degreeTitle ? degreeTitle.label : null,
            updated_last_paid_date,
            special_case: classItem.special_case,
          };
        }),
      ));
    const flattenedMemberships = updatedClasses && updatedClasses.flat();

    return NextResponse.json({
      success: true,
      data: { updatedTutorInfo, flattenedMemberships },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
