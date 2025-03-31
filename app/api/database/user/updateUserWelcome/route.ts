import { NextResponse } from "next/server";
import { getXataClient } from "@/src/xata";
import { updateUserWelcome } from "@/data/user";

const xata = getXataClient();

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Email is required" },
        { status: 400 }
      );
    }

    const updatedUser = await xata.db.nextauth_users.update(id, {
      first_time: false,
    });

    return NextResponse.json({ success: true, data: updatedUser });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
