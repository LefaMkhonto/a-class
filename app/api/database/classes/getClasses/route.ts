import { NextResponse } from "next/server";
import { db } from "@/src/db";
import { eq, and } from "drizzle-orm";
import {
  tutors,
  profiles,
  subjects,
  students,
  studentLessonMembership,
} from "@/src/db/schema";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const studentId = searchParams.get("student_id");

    let studentSpecialCase = "";
    if (studentId) {
      const student = await db.query.students.findFirst({
        where: eq(students.id, studentId),
      });

      if (!student) {
        return NextResponse.json(
          { success: false, error: "Student not found" },
          { status: 404 },
        );
      }

      studentSpecialCase = student.special_case || "";
    }

    const ClassesData = await db.query.classes.findMany();

    // Special case classes only show for students that match the same type.
    const filteredClasses = studentId
      ? ClassesData.filter((classItem: any) => {
          const classSpecialCase = classItem.special_case || "";
          return classSpecialCase === studentSpecialCase;
        })
      : ClassesData;

    const updatedClasses = await Promise.all(
      filteredClasses?.map(async (classItem: any) => {
        const tutor = classItem.tutor_id
          ? await db.query.tutors.findFirst({
              where: eq(tutors.id, classItem.tutor_id),
            })
          : null;

        const tutorInfo = tutor?.profile_id
          ? await db.query.profiles.findFirst({
              where: eq(profiles.id, tutor.profile_id),
            })
          : null;

        const subjectTitle = classItem?.subject
          ? await db.query.subjects.findFirst({
              where: eq(subjects.id, classItem.subject),
            })
          : null;

        const student_names = await Promise.all(
          classItem.student_ids?.map(async (studentId: any) => {
            const studentTitle = await db.query.students.findFirst({
              where: eq(students.id, studentId),
            });

            const memberships = await db.query.studentLessonMembership.findMany(
              {
                where: and(
                  eq(studentLessonMembership.student_id, studentId),
                  eq(studentLessonMembership.classes_id, classItem.id),
                ),
              },
            );

            let color = "text-red-500"; // Default to red if no memberships found
            if (memberships.length > 0) {
              const membership = memberships[0];
              if (membership.number_of_hours_booked) {
                if (
                  membership.number_of_hours_booked > 0 &&
                  membership.number_of_hours_booked ===
                    membership.number_of_hours_completed
                ) {
                  color = "text-green-500"; // Green if hours booked and completed match
                }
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
          updatedTutor: tutor,
          student_names,
          tutorInfo,
          tutor_id: tutor?.id,
          tutor_name: tutorInfo?.name,
          subjectLable: subjectTitle?.label,
        };
      }),
    );

    return NextResponse.json({ success: true, data: updatedClasses });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
