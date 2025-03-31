import Footer from "@/components/common/Footer";
import Navbar from "@/components/common/Navbar";
import HowItWorks from "@/components/homescreen/HowItWorks";
import MainDiv from "@/components/homescreen/MainDiv";
import OwnerDiv from "@/components/homescreen/OwnerDiv";
import ReviewCarousal from "@/components/homescreen/ReviewCarousal";
import ScrollingIcons from "@/components/homescreen/ScrollingIcons";
import WhyAClassCarousal from "@/components/homescreen/WhyAClassCarousal";

import { getServerSession } from "next-auth";
import { authConfig } from "@/lib/auth";

export default async function Home() {
  const session = await getServerSession(authConfig);
  return (
    <div className=" items-center justify-items-center min-h-screen  font-[family-name:var(--font-geist-sans)]">
      <Navbar session={session} />
      <MainDiv />
      <ScrollingIcons />
      <WhyAClassCarousal />
      <HowItWorks />
      <OwnerDiv />
      <ReviewCarousal />
      <Footer />
    </div>
  );
}
