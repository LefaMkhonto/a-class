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

interface WithdrawalConfirmedEmailProps {
  tutorName: string;
  amount: number;
}

export const WithdrawalConfirmedEmail = ({
  tutorName,
  amount,
}: WithdrawalConfirmedEmailProps) => (
  <Html>
    <Head />
    <Preview>Your withdrawal request was received</Preview>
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
            We have received your withdrawal request.
          </Text>
          <Text style={paragraph}>Amount withdrawn: R{amount}</Text>
          <Text style={paragraph}>
            Funds should reflect in your account within 3-5 working days. If you
            have any questions, please contact support.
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

WithdrawalConfirmedEmail.PreviewProps = {
  tutorName: "Tutor",
  amount: 500,
} as WithdrawalConfirmedEmailProps;

export default WithdrawalConfirmedEmail;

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
