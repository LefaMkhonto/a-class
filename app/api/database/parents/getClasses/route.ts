import { NextResponse } from "next/server";
import { db } from "@/src/db";
import { eq } from "drizzle-orm";
import {
  students,
  studentLessonMembership,
  classes,
  subjects,
} from "@/src/db/schema";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const user_id = searchParams.get("user_id");

    if (!user_id) {
      return NextResponse.json(
        { success: false, error: "User ID is required" },
        { status: 400 },
      );
    }

    const studentsList = await db.query.students.findMany({
      where: eq(students.profile_id, user_id),
    });

    const updatedStudents = await Promise.all(
      studentsList?.map(async (student: any) => {
        const memberships = await db.query.studentLessonMembership.findMany({
          where: eq(studentLessonMembership.student_id, student.id),
        });

        const updatedMemberships = await Promise.all(
          memberships.map(async (membership: any) => {
            const cls = await db.query.classes.findFirst({
              where: eq(classes.id, membership.classes_id),
            });
            const subject = cls?.subject
              ? await db.query.subjects.findFirst({
                  where: eq(subjects.id, cls.subject),
                })
              : null;
            let status = "Awaiting payment";
            if (
              membership.number_of_hours_booked >
              membership.number_of_hours_completed
            ) {
              status = "In class";
            }

            const specialCase =
              membership.special_case || cls?.special_case || "";
            const priceOverride =
              membership.price_override || cls?.price_override || 0;
            const pricePerHour = priceOverride > 0 ? priceOverride : 125;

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
              id: membership.id,
              special_case: specialCase,
              price_override: priceOverride,
              price_per_hour: pricePerHour,
            };
          }),
        );

        return updatedMemberships;
      }),
    );
    const flattenedMemberships = updatedStudents.flat();

    return NextResponse.json({ success: true, data: flattenedMemberships });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
