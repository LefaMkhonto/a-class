import { NextResponse } from "next/server";
import { getXataClient } from "@/src/xata";

const xata = getXataClient();

export async function GET(request: Request) {
  try {
    const studentsData = await xata.db.students
      .select([
        "id",
        "subjects",
        "school",
        "student_name",
        "applying",
        "user.id",
      ])
      .getAll();

    let status = "enrolled";
    const updatedStudents = await Promise.all(
      studentsData?.map(async (student: any) => {
        const subjectLabels = await Promise.all(
          student.subjects?.map(async (subject: any) => {
            const subjectTitle = await xata.db.subjects.read(subject);
            const classes = await xata.db.classes
              .filter({
                subject: subject,
                grade: student.grade,
              })
              .getAll();

            const memberships = await xata.db.student_lesson_membership
              .filter({
                student: student.id,
              })
              .getAll();

            const isAssigned = await Promise.all(
              classes.map(async (lesson: any) => {
                const matchedStudent = Array.isArray(lesson.student_ids)
                  ? lesson.student_ids.some(
                      (student_id: any) => student_id === student.id
                    )
                  : false;
                const membership = await xata.db.student_lesson_membership
                  .filter({
                    classes: lesson.id,
                    student: student.id,
                  })
                  .getFirst();
                return { matchedStudent, membership };
              })
            );

            const filteredAssigned = isAssigned.filter(
              (item) => item.matchedStudent
            );

            let color;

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
            } else {
              if (student.applying === true) {
                color = "text-black";
                status = "applying";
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
        return { ...student, subjectLabels, status };
      })
    );

    return NextResponse.json({ success: true, data: updatedStudents });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
