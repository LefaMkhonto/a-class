import EmailFooter from "@/components/email-components/EmailFooter";
import {
  Body,
  Button,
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

interface LessonLinkEmailProps {
  studentName: string;
  link: string;
  className?: string;
}

export const LessonLinkEmail = ({
  studentName,
  link,
  className,
}: LessonLinkEmailProps) => (
  <Html>
    <Head />
    <Preview>
      Your lesson link is ready - Join your A-Class tutoring session
    </Preview>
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
            Your tutor has sent you the lesson link! Click the button below to
            join your tutoring session.
          </Text>
          <Section style={btnContainer}>
            <Button style={button} href={link}>
              Join Lesson
            </Button>
          </Section>
          <Text style={paragraph}>
            Or copy and paste this link in your browser:
          </Text>
          <Text style={linkText}>{link}</Text>
          <Text style={paragraph}>
            If you have any issues accessing the lesson, please contact your
            tutor or reach out to our support team.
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

LessonLinkEmail.PreviewProps = {
  studentName: "Student",
  link: "https://zoom.us/j/123456789",
  className: "Mathematics",
} as LessonLinkEmailProps;

export default LessonLinkEmail;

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

const linkText = {
  fontSize: "14px",
  lineHeight: "24px",
  color: "#065f46",
  margin: "16px 0",
  padding: "12px",
  backgroundColor: "#f0fdf4",
  borderRadius: "6px",
  wordBreak: "break-all" as const,
};

const btnContainer = {
  textAlign: "center" as const,
  margin: "32px 0",
};

const button = {
  backgroundColor: "#065f46",
  borderRadius: "6px",
  color: "#fff",
  fontSize: "16px",
  fontWeight: "bold",
  textDecoration: "none",
  textAlign: "center" as const,
  display: "inline-block",
  padding: "12px 32px",
};

const hr = {
  borderColor: "#e5e7eb",
  margin: "20px 0",
};

const footer = {
  color: "#6b7280",
  fontSize: "12px",
};
