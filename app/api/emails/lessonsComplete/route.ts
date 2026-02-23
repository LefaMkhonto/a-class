import { Resend } from "resend";
import LessonsCompleteEmail from "@/components/emails/lessons-complete";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { email, studentName, subject, tutorName, grade } =
      await request.json();

    const data = await resend.emails.send({
      from: "A-Class Tutoring <aclass@pagepeddle.co.za>",
      to: [email],
      subject: "Your lessons are complete",
      react: LessonsCompleteEmail({
        studentName: studentName || "Student",
        subject,
        tutorName,
        grade,
      }),
    });

    return Response.json({ success: true, data });
  } catch (error) {
    console.error("Error sending lessons complete email:", error);
    return Response.json(
      {
        error:
          error instanceof Error ? error.message : "Unknown error occurred",
      },
      { status: 500 },
    );
  }
}
