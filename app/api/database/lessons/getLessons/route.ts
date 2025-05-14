import { NextResponse } from "next/server";
import { getXataClient } from "@/src/xata";
import { format } from "date-fns";

const xata = getXataClient();

const formatTime = (timestamp: number) => {
  return format(timestamp, "y LLLL do");
};

export async function GET(request: Request) {
  try {
    const LessonsData = await xata.db.lessons
      .select(["id", "xata.createdAt", "student_membership", "classes"])
      .getAll();

    const updatedLessons = await Promise.all(
      LessonsData?.map(async (lesson: any) => {
        const classes = lesson.classes?.id
          ? await xata.db.classes.read(lesson.classes.id)
          : null;

        const student_lesson_membership = lesson.student_membership?.id
          ? await xata.db.student_lesson_membership.read(
              lesson.student_membership.id
            )
          : null;

        const tutor = classes?.tutor?.id
          ? await xata.db.tutors.read(classes?.tutor.id)
          : null;

        const tutorInfo = tutor?.user?.id
          ? await xata.db.nextauth_users.read(tutor.user.id)
          : null;

        const student = student_lesson_membership?.student?.id
          ? await xata.db.students.read(student_lesson_membership?.student?.id)
          : null;

        const subject = classes?.subject
          ? await xata.db.subjects.read(classes?.subject)
          : null;

        const updatedPaymentDate = formatTime(lesson.xata.createdAt);

        return {
          ...lesson,
          updatedTutor: tutor,
          tutorInfo,
          tutor_name: tutorInfo?.name,
          student_name: student?.student_name,
          subjectLable: subject?.label,
          grade: classes?.grade,
          lesson_date: updatedPaymentDate,
        };
      })
    );

    return NextResponse.json({ success: true, data: updatedLessons });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
