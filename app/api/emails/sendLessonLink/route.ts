import { Resend } from "resend";
import LessonLinkEmail from "@/components/emails/lesson-link";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { emails, link, classId, studentNames } = await request.json();

    // If studentNames is provided, send individual emails with student names
    // Otherwise, send generic emails to all addresses
    if (
      studentNames &&
      Array.isArray(studentNames) &&
      studentNames.length === emails.length
    ) {
      // Send individual emails to each student
      const emailPromises = emails.map((email: string, index: number) =>
        resend.emails.send({
          from: "A-Class Tutoring <admin@pagepeddle.co.za>",
          to: [email],
          subject: "Your lesson link is ready!",
          react: LessonLinkEmail({
            studentName: studentNames[index] || "Student",
            link,
          }),
        }),
      );

      const results = await Promise.all(emailPromises);
      return Response.json({
        success: true,
        data: results,
      });
    } else {
      // Send generic emails if no student names provided
      const emailPromises = emails.map((email: string) =>
        resend.emails.send({
          from: "A-Class Tutoring <aclass@a-class.co.za>",
          to: [email],
          subject: "Your lesson link is ready!",
          react: LessonLinkEmail({
            studentName: "Student",
            link,
          }),
        }),
      );

      const results = await Promise.all(emailPromises);
      return Response.json({
        success: true,
        data: results,
      });
    }
  } catch (error) {
    console.error("Error sending lesson link emails:", error);
    return Response.json(
      {
        error:
          error instanceof Error ? error.message : "Unknown error occurred",
      },
      { status: 500 },
    );
  }
}
