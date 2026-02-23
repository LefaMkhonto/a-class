import CookiePolicy from "./COOKIE_POLICY";

export const metadata = {
  title: "Cookie Policy | A-Class Tutoring",
  description:
    "Learn about how A-Class uses cookies and tracking technologies. Compliant with POPIA (Protection of Personal Information Act).",
  canonical: "https://a-class-tutoring.co.za/cookie-policy",
  robots: "index, follow",
  openGraph: {
    title: "Cookie Policy | A-Class Tutoring",
    description:
      "Learn about how A-Class uses cookies and tracking technologies.",
    url: "https://a-class-tutoring.co.za/cookie-policy",
    siteName: "A-Class Tutoring",
    type: "website",
  },
};

export default function CookiePolicyPage() {
  return <CookiePolicy />;
}
