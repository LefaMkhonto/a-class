import { NextResponse } from "next/server";
import { getXataClient } from "@/src/xata";
import { getUserByEmail } from "@/data/user";

const xata = getXataClient();

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const name = searchParams.get("name");
    const school = searchParams.get("school");
    const subjectsString = searchParams.get("subjects"); // This is a string
    const email = searchParams.get("email");
    const startDateRaw = searchParams.get("date");
    const startDate = startDateRaw
      ? new Date(startDateRaw).toISOString()
      : null;

    if (!email || !school || !name || !subjectsString || !startDate) {
      return NextResponse.json(
        { success: false, error: "missing information for sign up" },
        { status: 400 }
      );
    }

    let subjects: string[] = [];

    try {
      subjects = JSON.parse(subjectsString); // Try parsing JSON (if sent as JSON string)
    } catch (e) {
      subjects = subjectsString.split(",").map((s) => s.trim()); // Fallback to comma-separated
    }

    const subjectRecords = await Promise.all(
      subjects.map(async (subjectId) => {
        return await xata.db.subjects.read(subjectId);
      })
    );

    const validSubjects = subjectRecords
      .filter((subject) => subject !== null && subject !== undefined)
      .map((subject) => subject!.id);

    const createUser = await xata.db.students.create({
      email_for_lesson: email.toLowerCase(),
      subjects: validSubjects,
      school: school,
      start_date: startDate,
      student_name: name,
    });

    return NextResponse.json({ success: true, data: createUser });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
