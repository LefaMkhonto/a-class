import { NextResponse } from "next/server";
import { banks } from "@/src/db/schema";
import { db } from "@/src/db";

export async function GET(request: Request) {
  try {
    const banksData = await db.select().from(banks);

    return NextResponse.json({ success: true, data: banksData });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
