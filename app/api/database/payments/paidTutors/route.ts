import { NextResponse } from "next/server";
import { getXataClient } from "@/src/xata";
import { format } from "date-fns";

const xata = getXataClient();

const formatTime = (timestamp: number) => {
  return format(timestamp, "y LLLL do");
};

export async function GET(request: Request) {
  try {
    const paidTutors = await xata.db.payments
      .select(["id", "amount", "tutor", "classes", "xata.createdAt"])
      .getAll();

    const paidTutorsData = await Promise.all(
      paidTutors?.map(async (payment: any) => {
        const tutor = payment.tutor?.id
          ? await xata.db.tutors.read(payment.tutor.id)
          : null;

        const tutorInfo = tutor?.user?.id
          ? await xata.db.nextauth_users.read(tutor.user.id)
          : null;

        const classes = payment.classes?.id
          ? await xata.db.classes.read(payment.classes.id)
          : null;

        const subjectTitle = classes?.subject
          ? await xata.db.subjects.read(classes.subject)
          : null;

        const updatedPaymentDate = formatTime(payment.xata.createdAt);

        return {
          ...payment,
          updatedTutor: tutor,
          tutorInfo,
          tutor_name: tutorInfo?.name,
          subjectLabel: subjectTitle?.label,
          completed_lessons: classes?.completed_lessons,
          Grade: classes?.grade,
          date: updatedPaymentDate,
        };
      })
    );

    return NextResponse.json({ success: true, data: paidTutorsData });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
