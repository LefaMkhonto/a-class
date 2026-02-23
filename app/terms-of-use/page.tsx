import TermsOfUseComponent from "./TERMS_OF_USE";

export const metadata = {
  title: "Terms of Use | A-Class Tutoring",
  description:
    "Comprehensive Terms of Use for A-Class online tutoring platform. Covers parental responsibilities, tutor conduct, payments, refunds, and safety disclaimers.",
  canonical: "https://a-class-tutoring.co.za/terms-of-use",
  robots: "index, follow",
  openGraph: {
    title: "Terms of Use | A-Class Tutoring",
    description:
      "Read our comprehensive Terms of Use for the A-Class online tutoring platform.",
    url: "https://a-class-tutoring.co.za/terms-of-use",
    siteName: "A-Class Tutoring",
    type: "website",
  },
};

export default function TermsOfUsePageLegacy() {
  return <TermsOfUseComponent />;
}
