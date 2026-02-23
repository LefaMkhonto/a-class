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

interface LessonsAlmostCompleteEmailProps {
  studentName: string;
  subject?: string;
  tutorName?: string;
  grade?: string | number;
}

export const LessonsAlmostCompleteEmail = ({
  studentName,
  subject,
  tutorName,
  grade,
}: LessonsAlmostCompleteEmailProps) => (
  <Html>
    <Head />
    <Preview>You have one lesson remaining</Preview>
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
            Your tutoring package is nearly complete. You have one lesson
            remaining.
          </Text>
          {subject ? <Text style={paragraph}>Subject: {subject}</Text> : null}
          {grade !== undefined && grade !== null ? (
            <Text style={paragraph}>Grade: {grade}</Text>
          ) : null}
          {tutorName ? <Text style={paragraph}>Tutor: {tutorName}</Text> : null}
          <Text style={paragraph}>
            If you would like to continue after your final lesson, reply to this
            email to let us know your preferred schedule or contact your tutor
            directly.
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

LessonsAlmostCompleteEmail.PreviewProps = {
  studentName: "Student",
  subject: "Mathematics",
  tutorName: "Ms. Patel",
  grade: 10,
} as LessonsAlmostCompleteEmailProps;

export default LessonsAlmostCompleteEmail;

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
