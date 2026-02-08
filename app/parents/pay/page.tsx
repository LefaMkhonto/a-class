import { Metadata } from "next";
import { getCurrentUserEmail } from "@/lib/get-current-user";
import PayLessonsForm from "@/components/forms/PayLessonsForm";

export const metadata: Metadata = {
  title: "Login",
};

export default async function Home() {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const userEmail = await getCurrentUserEmail();
  const res = await fetch(
    `${baseUrl}/api/database/user/getUserByEmail?email=${userEmail}`,
  );
  const data = await res.json();
  if (data.success != true) {
    console.error("Error:", data.error);
  }
  const user = data.data;

  return (
    <div>
      <PayLessonsForm userID={user.id} />
    </div>
  );
}
