import { NextResponse } from "next/server";
import { db } from "@/src/db";
import { varsity } from "@/src/db/schema";

export async function GET(request: Request) {
  try {
    const varsitiesData = await db.select().from(varsity);

    return NextResponse.json({ success: true, data: varsitiesData });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
