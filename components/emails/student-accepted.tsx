import EmailFooter from "@/components/email-components/EmailFooter";
import {
  Body,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Preview,
  Tailwind,
  Text,
} from "@react-email/components";
import * as React from "react";

interface StudentAcceptedEmailProps {
  studentName: string;
}

export const StudentAcceptedEmail = ({
  studentName,
}: StudentAcceptedEmailProps) => (
  <Html>
    <Head />
    <Preview>Your tutoring application was accepted</Preview>
    <Tailwind>
      <Body style={main}>
        <Container style={container}>
          <Img
            src={`${process.env.NEXT_PUBLIC_BASE_URL}/Logo.svg`}
            width="150"
            alt="A-Class Logo"
            style={logo}
          />
          <Hr style={hr} />
          <Text style={paragraph}>Hi, {studentName}</Text>
          <Text style={paragraph}>
            Great news! Your application for tutoring on the A-Class platform
            has been accepted.
          </Text>
          <Text style={paragraph}>
            We will send a follow-up email to confirm a short meeting to discuss
            lesson logistics, preferred subjects, and scheduling. If you have
            any questions about how lessons work, this meeting is the perfect
            time to ask.
          </Text>
          <Text style={paragraph}>
            Please reply to this email with your availability for a quick
            meeting so we can finalize your schedule.
          </Text>
          <Text style={paragraph}>
            Best,
            <br />
            The A-Class Tutoring team
          </Text>
          <Hr style={hr} />
          <EmailFooter />
        </Container>
      </Body>
    </Tailwind>
  </Html>
);

StudentAcceptedEmail.PreviewProps = {
  studentName: "Student",
} as StudentAcceptedEmailProps;

export default StudentAcceptedEmail;

const main = {
  backgroundColor: "#ffffff",
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen-Sans,Ubuntu,Cantarell,"Helvetica Neue",sans-serif',
};

const container = {
  margin: "0 auto",
  padding: "20px 0 48px",
  maxWidth: "600px",
};

const logo = {
  margin: "0 auto",
  display: "block",
};

const paragraph = {
  fontSize: "16px",
  lineHeight: "26px",
  color: "#333333",
  margin: "16px 0",
};

const hr = {
  borderColor: "#e5e7eb",
  margin: "20px 0",
};
