import { NextResponse } from "next/server";
import { db } from "@/src/db";
import { eq } from "drizzle-orm";
import { tutors, paymentsMade, profiles, subjects } from "@/src/db/schema";
import { format } from "date-fns";

const formatTime = (timestamp: Date | null) => {
  if (!timestamp) return null;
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
    const tutor = await db.query.tutors.findFirst({
      where: eq(tutors.profile_id, user_id),
    });

    const payments = await db.query.paymentsMade.findMany({
      where: eq(paymentsMade.tutor_id, tutor?.id || ""),
    });

    const paidTutorsData = await Promise.all(
      payments?.map(async (payment: any) => {
        const tutorData = payment.tutor_id
          ? await db.query.tutors.findFirst({
              where: eq(tutors.id, payment.tutor_id),
            })
          : null;

        const tutorInfo = tutorData?.profile_id
          ? await db.query.profiles.findFirst({
              where: eq(profiles.id, tutorData.profile_id),
            })
          : null;

        const subjectTitle = payment?.subject
          ? await db.query.subjects.findFirst({
              where: eq(subjects.id, payment.subject),
            })
          : null;

        const updatedPaymentDate = formatTime(payment.created_at);

        return {
          ...payment,
          updatedTutor: tutorData,
          tutorInfo,
          tutor_name: tutorInfo?.name,
          subject: subjectTitle?.label,
          subjectLabel: subjectTitle?.label,
          date: payment.created_at.toISOString(),
          date_display: updatedPaymentDate,
        };
      }),
    );

    return NextResponse.json({ success: true, data: paidTutorsData });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
