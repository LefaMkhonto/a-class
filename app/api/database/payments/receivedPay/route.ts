import { NextResponse } from "next/server";
import { getXataClient } from "@/src/xata";
import { format } from "date-fns";

const xata = getXataClient();

const formatTime = (timestamp: number) => {
  return format(timestamp, "y LLLL do");
};

export async function GET(request: Request) {
  try {
    const recievedPay = await xata.db.recieved_pay
      .select([
        "id",
        "amount",
        "subject",
        "grade",
        "student_name",
        "number_of_lessons_booked",
        "xata.createdAt",
      ])
      .getAll();

    const updatedReceivedPay = await Promise.all(
      recievedPay?.map(async (payment: any) => {
        const subject = payment?.subject
          ? await xata.db.subjects.read(payment.subject)
          : null;

        const updatedPaymentDate = formatTime(payment.xata.createdAt);

        return {
          ...payment,
          subjectLable: subject?.label,
          date: updatedPaymentDate,
        };
      })
    );

    return NextResponse.json({ success: true, data: updatedReceivedPay });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
