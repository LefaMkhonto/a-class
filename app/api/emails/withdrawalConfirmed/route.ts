import { Resend } from "resend";
import WithdrawalConfirmedEmail from "@/components/emails/withdrawal-confirmed";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { email, tutorName, amount } = await request.json();

    const data = await resend.emails.send({
      from: "A-Class Tutoring <aclass@pagepeddle.co.za>",
      to: [email],
      subject: "Withdrawal request received",
      react: WithdrawalConfirmedEmail({
        tutorName: tutorName || "Tutor",
        amount: Number(amount || 0),
      }),
    });

    return Response.json({ success: true, data });
  } catch (error) {
    console.error("Error sending withdrawal confirmation email:", error);
    return Response.json(
      {
        error:
          error instanceof Error ? error.message : "Unknown error occurred",
      },
      { status: 500 },
    );
  }
}
