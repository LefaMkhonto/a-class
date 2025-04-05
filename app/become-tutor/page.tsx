import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getXataClient } from "@/src/xata";
import { getServerSession } from "next-auth";
import { authConfig } from "@/lib/auth";
import LoginForm from "@/components/forms/LoginForm";
import BecomeTutorForm from "@/components/forms/BecomeTutorForm";

export const metadata: Metadata = {
  title: "Login",
};

const xata = getXataClient();
export default async function Home() {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const session = await getServerSession(authConfig);
  const res = await fetch(
    `${baseUrl}/api/database/user/getUserByEmail?email=${session?.user?.email}`
  );
  const data = await res.json();
  if (data.success != true) {
    console.error("Error:", data.error);
  }
  const user = data.data;
  // if (session) return redirect("/");
  return (
    <div className="mx-4">
      <BecomeTutorForm userID={user.id} />
    </div>
  );
}
