import Navbar from "@/components/Navbar";
import ModernFooter from "@/components/ModernFooter";
import { Metadata } from "next";
import CentersSection from "@/components/centers/CentersSection";

export const metadata: Metadata = {
  title: "Our Centers | Mohalla Paatshala",
  description: "Learn about our current and previous centers across India where we provide quality education to children.",
};

export default function CentersPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-20 pb-10 bg-white">
        <CentersSection />
      </div>
      <ModernFooter />
    </main>
  );
} 