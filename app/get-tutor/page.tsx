import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getXataClient } from "@/src/xata";
import { getServerSession } from "next-auth";
import { authConfig } from "@/lib/auth";
import GetTutorForm from "@/components/forms/GetTutorForm";
import LoginForm from "@/components/forms/LoginForm";

export const metadata: Metadata = {
  title: "Login",
};

const xata = getXataClient();
export default async function Home() {
  const session = await getServerSession(authConfig);

  // if (session) return redirect("/");
  return (
    <div className="mx-4">
      <GetTutorForm />
    </div>
  );
}
