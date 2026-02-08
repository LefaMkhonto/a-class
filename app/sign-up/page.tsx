import { Metadata } from "next";
import { redirect } from "next/navigation";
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
