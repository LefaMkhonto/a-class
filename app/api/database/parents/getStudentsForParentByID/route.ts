import { NextResponse } from "next/server";
import { db } from "@/src/db";
import { eq, and } from "drizzle-orm";
import {
  students,
  subjects,
  classes,
  studentLessonMembership,
  schools,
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

    const studentsData = await db.query.students.findMany({
      where: eq(students.profile_id, user_id),
    });

    const updatedStudents = await Promise.all(
      studentsData?.map(async (student: any) => {
        const status = student.applying === true ? "applying" : "enrolled";
        // Get school label
        let schoolTitle = null;
        if (student.school) {
          const schoolData = await db.query.schools.findFirst({
            where: eq(schools.value, student.school),
          });
          schoolTitle = schoolData?.label || student.school;
        }
        const subjectLabels = await Promise.all(
          student.subjects?.map(async (subject: any) => {
            const subjectTitle = await db.query.subjects.findFirst({
              where: eq(subjects.id, subject),
            });
            const classesList = await db.query.classes.findMany({
              where: eq(classes.subject, subject),
            });

            const memberships = await db.query.studentLessonMembership.findMany(
              {
                where: eq(studentLessonMembership.student_id, student.id),
              },
            );

            const isAssigned = await Promise.all(
              classesList.map(async (lesson: any) => {
                const matchedStudent = Array.isArray(lesson.student_ids)
                  ? lesson.student_ids.some(
                      (student_id: any) => student_id === student.id,
                    )
                  : false;
                const membership =
                  await db.query.studentLessonMembership.findFirst({
                    where: and(
                      eq(studentLessonMembership.classes_id, lesson.id),
                      eq(studentLessonMembership.student_id, student.id),
                    ),
                  });
                return { matchedStudent, membership };
              }),
            );

            const filteredAssigned = isAssigned.filter(
              (item) => item.matchedStudent,
            );

            let color;
            let grade = null;

            if (filteredAssigned.length > 0 && filteredAssigned[0].membership) {
              if (
                filteredAssigned[0].membership.number_of_lessons_booked !==
                  filteredAssigned[0].membership.number_of_lessons_comp &&
                filteredAssigned[0].membership.number_of_lessons_booked !== 0
              ) {
                color = "text-green-500";
              } else {
                color = "text-blue-500";
              }
              // Get the grade from the assigned class
              const assignedClass = classesList.find(
                (cls: any) =>
                  Array.isArray(cls.student_ids) &&
                  cls.student_ids.some((sid: any) => sid === student.id),
              );
              grade = assignedClass?.grade || null;
            } else {
              if (student.applying === true) {
                color = "text-black";
              } else {
                color = "text-red-500";
              }
            }

            return {
              id: subjectTitle?.id,
              label: " " + subjectTitle?.label || null,
              color: color,
              grade: grade,
            };
          }) || [],
        );
        return { ...student, school: schoolTitle, subjectLabels, status };
      }),
    );

    return NextResponse.json({ success: true, data: updatedStudents });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
