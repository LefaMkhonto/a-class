import { Metadata } from "next";
import SignUpForm from "@/components/forms/SignUpForm";

export const metadata: Metadata = {
  title: "Sign Up",
};

export default async function Home() {
  return (
    <div className="mx-4">
      <SignUpForm />
    </div>
  );
}
