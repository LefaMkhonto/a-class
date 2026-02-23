import { Metadata } from "next";
import NewPasswordForm from "@/components/forms/new-password-form";

export const metadata: Metadata = {
  title: "New Password",
};

export default async function NewPasswordPage() {
  return (
    <div className="mx-4">
      <NewPasswordForm />
    </div>
  );
}
