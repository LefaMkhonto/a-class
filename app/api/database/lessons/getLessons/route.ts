import { NextResponse } from "next/server";
import { db } from "@/src/db";
import { eq } from "drizzle-orm";
import { lessons, subjects } from "@/src/db/schema";
import { format } from "date-fns";

const formatTime = (timestamp: Date) => {
  return format(timestamp, "y LLLL do");
};

export async function GET(request: Request) {
  try {
    const LessonsData = await db.query.lessons.findMany();

    const updatedLessons = await Promise.all(
      LessonsData?.map(async (lesson: any) => {
        const subject = lesson?.subject
          ? await db.query.subjects.findFirst({
              where: eq(subjects.id, lesson.subject),
            })
          : null;

        const updatedLessonDate = formatTime(lesson.created_at);

        return {
          ...lesson,
          subjectLable: subject?.label,
          lesson_date: lesson.created_at.toISOString(),
          lesson_date_display: updatedLessonDate,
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
