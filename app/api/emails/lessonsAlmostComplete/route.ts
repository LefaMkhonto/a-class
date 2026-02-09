import { Resend } from "resend";
import LessonsAlmostCompleteEmail from "@/components/emails/lessons-almost-complete";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { email, studentName, subject, tutorName, grade } =
      await request.json();

    const data = await resend.emails.send({
      from: "A-Class Tutoring <aclass@pagepeddle.co.za>",
      to: [email],
      subject: "You have one lesson remaining",
      react: LessonsAlmostCompleteEmail({
        studentName: studentName || "Student",
        subject,
        tutorName,
        grade,
      }),
    });

    return Response.json({ success: true, data });
  } catch (error) {
    console.error("Error sending lessons almost complete email:", error);
    return Response.json(
      {
        error:
          error instanceof Error ? error.message : "Unknown error occurred",
      },
      { status: 500 },
    );
  }
}
