import { Resend } from "resend";
import WelcomeEmail from "@/components/emails/welcome";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { firstName, email } = await request.json();
    const data = await resend.emails.send({
      from: "A-Class <aclass@pagepeddle.co.za>",
      to: [email],
      subject: "Welcome to A-Class!",
      react: WelcomeEmail({
        firstName,
      }),
    });

    return Response.json(data);
  } catch (error) {
    return Response.json({ error });
  }
}
