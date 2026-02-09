import { Resend } from "resend";
import StudentAcceptedEmail from "@/components/emails/student-accepted";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { email, studentName } = await request.json();

    const data = await resend.emails.send({
      from: "A-Class Tutoring <aclass@pagepeddle.co.za>",
      to: [email],
      subject: "Your tutoring application was accepted",
      react: StudentAcceptedEmail({
        studentName: studentName || "Student",
      }),
    });

    return Response.json({ success: true, data });
  } catch (error) {
    console.error("Error sending student accepted email:", error);
    return Response.json(
      {
        error:
          error instanceof Error ? error.message : "Unknown error occurred",
      },
      { status: 500 },
    );
  }
}
