import { NextResponse } from "next/server";
import { db } from "@/src/db";
import { eq } from "drizzle-orm";
import {
  paymentsMade,
  tutors,
  profiles,
  classes,
  subjects,
} from "@/src/db/schema";
import { format } from "date-fns";

const formatTime = (timestamp: Date) => {
  return format(timestamp, "y LLLL do");
};

export async function GET(request: Request) {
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

        const classItem = payment.classes_id
          ? await db.query.classes.findFirst({
              where: eq(classes.id, payment.classes_id),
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
          updatedTutor: tutor,
          tutorInfo,
          tutor_name: tutorInfo?.name,
          subjectTitle: subjectTitle?.label,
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
