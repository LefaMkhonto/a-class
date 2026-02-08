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

interface WelcomeEmailProps {
  firstName: string;
}

export const WelcomeEmail = ({ firstName }: WelcomeEmailProps) => (
  <Html>
    <Head />
    <Preview>
      Welcome to A-Class Tutoring - Your path to academic success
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
          <Text style={paragraph}>Hi, {firstName}</Text>
          <Text style={paragraph}>
            Welcome to A-Class Tutoring! We&apos;re thrilled to have you on our
            platform. Get ready to improve your marks with personalized online
            tutoring from experienced tutors.
          </Text>
          <Section style={btnContainer}>
            <Button
              style={button}
              href={`${process.env.NEXT_PUBLIC_BASE_URL}/`}
            >
              Get Started
            </Button>
          </Section>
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

WelcomeEmail.PreviewProps = {
  firstName: "Student",
} as WelcomeEmailProps;

export default WelcomeEmail;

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
