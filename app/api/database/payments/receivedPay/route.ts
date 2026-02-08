import { NextResponse } from "next/server";
import { db } from "@/src/db";
import { eq } from "drizzle-orm";
import { recievedPay, subjects, students } from "@/src/db/schema";
import { format } from "date-fns";

const formatTime = (timestamp: Date) => {
  return format(timestamp, "y LLLL do");
};

export async function GET(request: Request) {
  try {
    const recievedPayData = await db.query.recievedPay.findMany();

    const updatedReceivedPay = await Promise.all(
      recievedPayData?.map(async (payment: any) => {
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

        const updatedPaymentDate = formatTime(payment.created_at);

        return {
          ...payment,
          subjectLable: subject?.label,
          date: payment.created_at.toISOString(),
          date_display: updatedPaymentDate,
          student_name: student?.student_name,
        };
      }),
    );

    return NextResponse.json({ success: true, data: updatedReceivedPay });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
