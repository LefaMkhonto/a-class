import { Resend } from "resend";
import ConfirmLessonEmail from "@/components/emails/confirm-lesson";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { emails, studentNames, subject, tutorName } = await request.json();

    const emailPromises = emails.map((email: string, index: number) =>
      resend.emails.send({
        from: "A-Class Tutoring <aclass@pagepeddle.co.za>",
        to: [email],
        subject: "Lesson attendance confirmed",
        react: ConfirmLessonEmail({
          studentName: studentNames?.[index] || "Student",
          subject,
          tutorName,
        }),
      }),
    );

    const results = await Promise.all(emailPromises);
    return Response.json({
      success: true,
      data: results,
    });
  } catch (error) {
    console.error("Error sending confirm lesson emails:", error);
    return Response.json(
      {
        error:
          error instanceof Error ? error.message : "Unknown error occurred",
      },
      { status: 500 },
    );
  }
}
