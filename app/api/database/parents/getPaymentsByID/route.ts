import { NextResponse } from "next/server";
import { db } from "@/src/db";
import { eq } from "drizzle-orm";
import {
  recievedPay,
  subjects,
  students,
  studentLessonMembership,
  classes,
} from "@/src/db/schema";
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

        const membership = payment?.membership_id
          ? await db.query.studentLessonMembership.findFirst({
              where: eq(studentLessonMembership.id, payment.membership_id),
            })
          : null;

        const classInfo = membership?.classes_id
          ? await db.query.classes.findFirst({
              where: eq(classes.id, membership.classes_id),
            })
          : null;

        // Ensure created_at is a Date object
        const createdAtDate =
          payment.created_at instanceof Date
            ? payment.created_at
            : new Date(payment.created_at);

        const updatedPaymentDate = formatTime(createdAtDate);

        const specialCase =
          membership?.special_case || classInfo?.special_case || "";
        const priceOverride =
          membership?.price_override || classInfo?.price_override || 0;
        const pricePerHour =
          payment.price_per_hour || (priceOverride > 0 ? priceOverride : 125);

        return {
          ...payment,
          subjectLable: subject?.label,
          date: createdAtDate.toISOString(),
          date_display: updatedPaymentDate,
          student_name: student?.student_name,
          special_case: specialCase,
          price_override: priceOverride,
          price_per_hour: pricePerHour,
          hours_confirmed: payment.hours_confirmed || 0,
          total_student_charge: payment.total_student_charge || 0,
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
