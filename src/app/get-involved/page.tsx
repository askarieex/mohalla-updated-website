import Navbar from "@/components/Navbar";
import ModernFooter from "@/components/ModernFooter";
import { Metadata } from "next";
import GetInvolvedSection from "@/components/get-involved/GetInvolvedSection";

export const metadata: Metadata = {
  title: "Get Involved | Mohalla Paatshala",
  description: "Join our mission to empower children through education. Learn how you can collaborate, volunteer, or work with us.",
};

export default function GetInvolvedPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-20 pb-10 bg-white">
        <GetInvolvedSection />
      </div>
      <ModernFooter />
    </main>
  );
} 