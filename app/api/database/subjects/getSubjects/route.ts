import { NextResponse } from "next/server";
import { getXataClient } from "@/src/xata";

const xata = getXataClient();

export async function GET(request: Request) {
  try {
    const subjectsData = await xata.db.subjects
      .select(["value", "label"])
      .getAll();

    return NextResponse.json({ success: true, data: subjectsData });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
