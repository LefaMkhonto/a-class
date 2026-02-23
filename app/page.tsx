import Footer from "@/components/common/Footer";
import Navbar from "@/components/common/Navbar";
import HowItWorks from "@/components/homescreen/HowItWorks";
import MainDiv from "@/components/homescreen/MainDiv";
import OwnerDiv from "@/components/homescreen/OwnerDiv";
import ReviewCarousal from "@/components/homescreen/ReviewCarousal";
import ScrollingIcons from "@/components/homescreen/ScrollingIcons";
import WhyAClassCarousal from "@/components/homescreen/WhyAClassCarousal";
import { getAuthUser, getUserProfile } from "@/lib/supabase/user";

export default async function Home() {
  const authUser = await getAuthUser();
  const profile = authUser ? await getUserProfile() : null;

  return (
    <div className=" items-center justify-items-center min-h-screen  font-[family-name:var(--font-geist-sans)]">
      <Navbar
        session={authUser}
        tutoring={profile?.tutor}
        admin={profile?.admin}
      />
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
