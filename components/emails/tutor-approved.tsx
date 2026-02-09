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

interface TutorApprovedEmailProps {
  tutorName: string;
}

export const TutorApprovedEmail = ({ tutorName }: TutorApprovedEmailProps) => (
  <Html>
    <Head />
    <Preview>Your tutor application was approved</Preview>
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
          <Text style={paragraph}>Hi, {tutorName}</Text>
          <Text style={paragraph}>
            Congratulations! Your tutor application has been approved.
          </Text>
          <Text style={paragraph}>
            We will schedule a brief onboarding meeting to confirm your
            interview details and answer any questions you may have about how
            lessons are structured, how the platform works, and how students are
            matched.
          </Text>
          <Text style={paragraph}>
            Please reply to this email with your availability so we can confirm
            the meeting date and time.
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

TutorApprovedEmail.PreviewProps = {
  tutorName: "Tutor",
} as TutorApprovedEmailProps;

export default TutorApprovedEmail;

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
