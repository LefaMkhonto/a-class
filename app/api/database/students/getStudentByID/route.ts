import { NextResponse } from "next/server";
import { db } from "@/src/db";
import { eq } from "drizzle-orm";
import {
  students,
  profiles,
  studentLessonMembership,
  classes,
  subjects,
  tutors,
  schools,
} from "@/src/db/schema";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const student_id = searchParams.get("student_id");

    if (!student_id) {
      return NextResponse.json(
        { success: false, error: "Student ID is required" },
        { status: 400 },
      );
    }

    // Get the student data
    const student = await db.query.students.findFirst({
      where: eq(students.id, student_id),
    });

    if (!student) {
      return NextResponse.json(
        { success: false, error: "Student not found" },
        { status: 404 },
      );
    }

    // Get the school label for the student's school identifier
    if (student.school) {
      const studentSchool = await db.query.schools.findFirst({
        where: eq(schools.value, student.school),
      });
      student.school = studentSchool?.label || student.school;
    }

    // Get the parent profile data
    const parent = await db.query.profiles.findFirst({
      where: eq(profiles.id, student.profile_id),
    });

    // Get all memberships for this student
    const memberships = await db.query.studentLessonMembership.findMany({
      where: eq(studentLessonMembership.student_id, student_id),
    });

    // Fetch full details for each membership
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

        // Get tutor information
        const tutor = cls?.tutor_id
          ? await db.query.tutors.findFirst({
              where: eq(tutors.id, cls.tutor_id),
            })
          : null;

        // Get tutor profile for full name
        const tutorProfile = tutor
          ? await db.query.profiles.findFirst({
              where: eq(profiles.id, tutor.profile_id),
            })
          : null;

        let status = "Awaiting payment";
        if (
          membership.number_of_hours_booked >
          membership.number_of_hours_completed
        ) {
          status = "In class";
        }

        const specialCase = membership.special_case || cls?.special_case || "";
        const priceOverride =
          membership.price_override || cls?.price_override || 0;
        const pricePerHour = priceOverride > 0 ? priceOverride : 125;

        return {
          id: cls?.id,
          status: status,
          subject_label: subject?.label,
          grade: cls?.grade,
          tutor_name: tutorProfile
            ? `${tutorProfile.name} ${tutorProfile.surname}`
            : "N/A",
          membership: {
            number_of_hours_booked: membership.number_of_hours_booked,
            number_of_hours_completed: membership.number_of_hours_completed,
            special_case: specialCase,
            price_override: priceOverride,
            price_per_hour: pricePerHour,
          },
        };
      }),
    );

    return NextResponse.json({
      success: true,
      data: {
        student,
        parent,
        flattenedMemberships: updatedMemberships,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
