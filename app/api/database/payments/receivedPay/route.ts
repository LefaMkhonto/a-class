import { NextResponse } from "next/server";
import { getXataClient } from "@/src/xata";
import { format } from "date-fns";

const xata = getXataClient();

const formatTime = (timestamp: number) => {
  return format(timestamp, "y LLLL do");
};

export async function GET(request: Request) {
  try {
    const membershipData = await xata.db.student_lesson_membership
      .select([
        "id",
        "number_of_lessons_comp",
        "number_of_lessons_booked",
        "payment_date",
        "student",
        "tutor",
        "amount",
        "classes",
      ])
      .getAll();

    const recievedPay = await xata.db.recieved_pay
      .select(["id", "amount", "student_memberrship", "xata.createdAt"])
      .getAll();

    const updatedReceivedPay = await Promise.all(
      recievedPay?.map(async (payment: any) => {
        const membership = payment.student_memberrship?.id
          ? await xata.db.student_lesson_membership.read(
              payment.student_memberrship.id
            )
          : null;

        const student = membership?.student?.id
          ? await xata.db.students.read(membership.student.id)
          : null;

        const studentInfo = student?.user?.id
          ? await xata.db.nextauth_users.read(student.user.id)
          : null;

        const tutor = membership?.tutor?.id
          ? await xata.db.tutors.read(membership.tutor.id)
          : null;

        const tutorInfo = tutor?.user?.id
          ? await xata.db.nextauth_users.read(tutor.user.id)
          : null;

        const classes = membership?.classes?.id
          ? await xata.db.classes.read(membership.classes.id)
          : null;

        const subjectTitle = classes?.subject
          ? await xata.db.subjects.read(classes.subject)
          : null;

        const updatedPaymentDate = formatTime(payment.xata.createdAt);

        return {
          ...payment,
          membership,
          updatedStudent: student,
          updatedTutor: tutor,
          tutorInfo,
          studentInfo,
          tutor_name: tutorInfo?.name,
          student_name: studentInfo?.name,
          updatedClasses: classes,
          subject: subjectTitle?.label,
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
