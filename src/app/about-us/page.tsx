import Navbar from "@/components/Navbar";
import ModernFooter from "@/components/ModernFooter";
import WhoWeAre from "@/components/about/WhoWeAre";
import Timeline from "@/components/about/Timeline";
import TeamMembers from "@/components/about/TeamMembers";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Mohalla Paatshala",
  description: "Learn about our mission, journey, and the dedicated team behind Mohalla Paatshala.",
};

export default function AboutUs() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-20 pb-10 bg-white">
        <WhoWeAre />
        <Timeline />
        <TeamMembers />
      </div>
      <ModernFooter />
    </main>
  );
} 