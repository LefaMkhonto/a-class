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

interface LessonsCompleteEmailProps {
  studentName: string;
  subject?: string;
  tutorName?: string;
  grade?: string | number;
}

export const LessonsCompleteEmail = ({
  studentName,
  subject,
  tutorName,
  grade,
}: LessonsCompleteEmailProps) => (
  <Html>
    <Head />
    <Preview>Your lessons are complete</Preview>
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
            You have completed all of your booked lessons.
          </Text>
          {subject ? <Text style={paragraph}>Subject: {subject}</Text> : null}
          {grade !== undefined && grade !== null ? (
            <Text style={paragraph}>Grade: {grade}</Text>
          ) : null}
          {tutorName ? <Text style={paragraph}>Tutor: {tutorName}</Text> : null}
          <Text style={paragraph}>
            If you would like to continue learning with A-Class Tutoring, reply
            to this email or contact your tutor to arrange additional lessons.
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

LessonsCompleteEmail.PreviewProps = {
  studentName: "Student",
  subject: "Mathematics",
  tutorName: "Ms. Patel",
  grade: 10,
} as LessonsCompleteEmailProps;

export default LessonsCompleteEmail;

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
