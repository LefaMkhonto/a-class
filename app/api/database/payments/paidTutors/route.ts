import { NextResponse } from "next/server";
import { db } from "@/src/db";
import { eq } from "drizzle-orm";
import {
  tutors,
  profiles,
  classes,
  subjects,
  studentLessonMembership,
} from "@/src/db/schema";
import { format } from "date-fns";

const formatTime = (timestamp: Date) => {
  return format(timestamp, "y LLLL do");
};

export async function GET() {
  try {
    const paidTutors = await db.query.paymentsMade.findMany();

    const paidTutorsData = await Promise.all(
      paidTutors?.map(async (payment: any) => {
        const tutor = payment.tutor_id
          ? await db.query.tutors.findFirst({
              where: eq(tutors.id, payment.tutor_id),
            })
          : null;

        const tutorInfo = tutor?.profile_id
          ? await db.query.profiles.findFirst({
              where: eq(profiles.id, tutor.profile_id),
            })
          : null;

        const membership = payment?.membership_id
          ? await db.query.studentLessonMembership.findFirst({
              where: eq(studentLessonMembership.id, payment.membership_id),
            })
          : null;

        const classItem = membership?.classes_id
          ? await db.query.classes.findFirst({
              where: eq(classes.id, membership.classes_id),
            })
          : null;

        const subjectTitle = payment?.subject
          ? await db.query.subjects.findFirst({
              where: eq(subjects.id, payment.subject),
            })
          : null;

        const updatedPaymentDate = formatTime(payment.created_at);

        const specialCase =
          membership?.special_case || classItem?.special_case || "";
        const priceOverride =
          membership?.price_override || classItem?.price_override || 0;
        const tutorHourlyRate = payment.tutor_rate_used || 75;

        return {
          ...payment,
          updatedTutor: tutor,
          tutorInfo,
          tutor_name: tutorInfo?.name,
          subjectTitle: subjectTitle?.label,
          subjectLabel: subjectTitle?.label,
          date: payment.created_at.toISOString(),
          date_display: updatedPaymentDate,
          special_case: specialCase,
          price_override: priceOverride,
          tutor_hourly_rate: tutorHourlyRate,
          hours_confirmed: payment.hours_confirmed || 0,
          total_tutor_payout: payment.total_tutor_payout || 0,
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
