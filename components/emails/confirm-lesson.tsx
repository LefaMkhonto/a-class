import EmailFooter from "@/components/email-components/EmailFooter";
import {
  Body,
  Column,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Tailwind,
  Text,
} from "@react-email/components";
import * as React from "react";

interface ConfirmLessonEmailProps {
  studentName: string;
  subject?: string;
  tutorName?: string;
}

export const ConfirmLessonEmail = ({
  studentName,
  subject,
  tutorName,
}: ConfirmLessonEmailProps) => (
  <Html>
    <Head />
    <Preview>Your lesson attendance is confirmed</Preview>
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
            Your attendance has been confirmed for your recent tutoring lesson.
          </Text>
          {subject ? <Text style={paragraph}>Subject: {subject}</Text> : null}
          {tutorName ? <Text style={paragraph}>Tutor: {tutorName}</Text> : null}
          <Text style={paragraph}>
            If there are any issues or you believe this is incorrect, please
            contact your tutor or our support team.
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

ConfirmLessonEmail.PreviewProps = {
  studentName: "Student",
  subject: "Mathematics",
  tutorName: "Ms. Patel",
} as ConfirmLessonEmailProps;

export default ConfirmLessonEmail;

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

const footer = {
  color: "#6b7280",
  fontSize: "12px",
};
