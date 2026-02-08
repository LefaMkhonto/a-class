import { NextResponse } from "next/server";
import { db } from "@/src/db";
import { eq } from "drizzle-orm";
import { tutors, lessons, subjects, profiles } from "@/src/db/schema";
import { format } from "date-fns";

const formatTime = (timestamp: Date | null) => {
  if (!timestamp) return null;
  return format(timestamp, "y LLLL do");
};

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

    const tutor = await db.query.tutors.findFirst({
      where: eq(tutors.profile_id, user_id),
    });

    const lessonsList = await db.query.lessons.findMany({
      where: eq(lessons.tutor_id, tutor?.id || ""),
    });

    const updatedLessons = await Promise.all(
      lessonsList?.map(async (lesson: any) => {
        const subject = lesson?.subject
          ? await db.query.subjects.findFirst({
              where: eq(subjects.id, lesson.subject),
            })
          : null;

        const updatedPaymentDate = formatTime(lesson.created_at);

        return {
          ...lesson,
          subjectLable: subject?.label,
          lesson_date: lesson.created_at.toISOString(),
          lesson_date_display: updatedPaymentDate,
        };
      }),
    );

    return NextResponse.json({ success: true, data: updatedLessons });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
