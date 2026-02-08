import { Metadata } from "next";
import { redirect } from "next/navigation";
import LoginForm from "@/components/forms/LoginForm";

export const metadata: Metadata = {
  title: "Login",
};

export default async function Home() {
  return (
    <div className="mx-4">
      <LoginForm />
    </div>
  );
}
