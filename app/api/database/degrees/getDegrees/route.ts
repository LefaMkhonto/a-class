import { NextResponse } from "next/server";
import { db } from "@/src/db";
import { degrees } from "@/src/db/schema";

export async function GET(request: Request) {
  try {
    const degreesData = await db.select().from(degrees);

    return NextResponse.json({ success: true, data: degreesData });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
