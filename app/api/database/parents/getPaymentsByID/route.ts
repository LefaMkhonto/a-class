import { NextResponse } from "next/server";
import { db } from "@/src/db";
import { eq } from "drizzle-orm";
import { recievedPay, subjects, students } from "@/src/db/schema";
import { format } from "date-fns";

const formatTime = (timestamp: Date) => {
  return format(timestamp, "y LLLL do");
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const user_id = searchParams.get("user_id");

  if (!user_id) {
    return NextResponse.json(
      { success: false, error: "User ID is required" },
      { status: 400 },
    );
  }

  try {
    const payments = await db.query.recievedPay.findMany({
      where: eq(recievedPay.parent_id, user_id),
    });

    const updatedReceivedPay = await Promise.all(
      (payments || [])?.map(async (payment: any) => {
        const subject = payment?.subject
          ? await db.query.subjects.findFirst({
              where: eq(subjects.id, payment.subject),
            })
          : null;

        const student = payment?.student_id
          ? await db.query.students.findFirst({
              where: eq(students.id, payment.student_id),
            })
          : null;

        // Ensure created_at is a Date object
        const createdAtDate =
          payment.created_at instanceof Date
            ? payment.created_at
            : new Date(payment.created_at);

        const updatedPaymentDate = formatTime(createdAtDate);

        return {
          ...payment,
          subjectLable: subject?.label,
          date: createdAtDate.toISOString(),
          date_display: updatedPaymentDate,
          student_name: student?.student_name,
        };
      }),
    );

    return NextResponse.json({ success: true, data: updatedReceivedPay || [] });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
