import { NextResponse } from "next/server";
import { db } from "@/src/db";
import { subjects } from "@/src/db/schema";

export async function GET(request: Request) {
  try {
    const subjectsData = await db.select().from(subjects);

    return NextResponse.json({ success: true, data: subjectsData });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
