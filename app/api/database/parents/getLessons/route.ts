import { NextResponse } from "next/server";
import { getXataClient } from "@/src/xata";
import { format } from "date-fns";

const xata = getXataClient();

const formatTime = (timestamp: number) => {
  return format(timestamp, "y LLLL do");
};

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const user_id = searchParams.get("user_id");

    if (!user_id) {
      return NextResponse.json(
        { success: false, error: "User ID is required" },
        { status: 400 }
      );
    }

    const lessons = await xata.db.lessons.filter({ parent: user_id }).getAll();

    const updatedLessons = await Promise.all(
      lessons?.map(async (lesson: any) => {
        const subject = lesson?.subject
          ? await xata.db.subjects.read(lesson?.subject)
          : null;

        const updatedPaymentDate = formatTime(lesson.xata.createdAt);

        return {
          ...lesson,
          subjectLable: subject?.label,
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
