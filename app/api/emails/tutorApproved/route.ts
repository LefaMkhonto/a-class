import { Resend } from "resend";
import TutorApprovedEmail from "@/components/emails/tutor-approved";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { email, tutorName } = await request.json();

    const data = await resend.emails.send({
      from: "A-Class Tutoring <aclass@pagepeddle.co.za>",
      to: [email],
      subject: "Your tutor application was approved",
      react: TutorApprovedEmail({
        tutorName: tutorName || "Tutor",
      }),
    });

    return Response.json({ success: true, data });
  } catch (error) {
    console.error("Error sending tutor approved email:", error);
    return Response.json(
      {
        error:
          error instanceof Error ? error.message : "Unknown error occurred",
      },
      { status: 500 },
    );
  }
}
