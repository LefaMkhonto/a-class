import { Metadata } from "next";
import { getXataClient } from "@/src/xata";
import { getServerSession } from "next-auth";
import { authConfig } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Create class page",
};

const xata = getXataClient();
export default async function Home({ params }: { params: { slug: string } }) {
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
  return <div className="mx-4">Create class page</div>;
}
