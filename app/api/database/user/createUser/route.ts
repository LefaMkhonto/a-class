import { NextResponse } from "next/server";
import { getXataClient } from "@/src/xata";
import { getUserByEmail } from "@/data/user";

const xata = getXataClient();

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get("email");
    const password = searchParams.get("password");
    const number = searchParams.get("number");
    const name = searchParams.get("name");
    const surname = searchParams.get("surname");

    if (!email || !password || !name || !surname || !number) {
      return NextResponse.json(
        { success: false, error: "missing information for sign up" },
        { status: 400 }
      );
    }

    const createUser = await xata.db.nextauth_users.create({
      email: email.toLowerCase(),
      phone_number: parseFloat(number),
      password: password,
      surname: surname,
      name: name,
      first_time: true,
    });

    return NextResponse.json({ success: true, data: createUser });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
