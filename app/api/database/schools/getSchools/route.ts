import { NextResponse } from "next/server";
import { db } from "@/src/db";
import { schools } from "@/src/db/schema";
import { ilike, or } from "drizzle-orm";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search");
    const limit = parseInt(searchParams.get("limit") || "50");

    let query = db.select().from(schools);

    // If search query provided, filter by label, value, area, or province
    if (search && search.length > 0) {
      const searchPattern = `%${search}%`;
      query = query.where(
        or(
          ilike(schools.label, searchPattern),
          ilike(schools.value, searchPattern),
          ilike(schools.area, searchPattern),
          ilike(schools.province, searchPattern),
        ),
      ) as typeof query;
    }

    // Limit results to prevent overwhelming the client
    const schoolsData = await query.limit(Math.min(limit, 100));

    return NextResponse.json({ success: true, data: schoolsData });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
