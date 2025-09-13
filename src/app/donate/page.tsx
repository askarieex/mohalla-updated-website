import Navbar from "@/components/Navbar";
import ModernFooter from "@/components/ModernFooter";
import DonateForm from "@/components/donate/DonateForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Donate | Mohalla Paatshala",
  description: "Support our mission to provide quality education to underprivileged children. Make a tax-deductible donation and help shape brighter futures.",
};

export default function DonatePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-20 pb-10 bg-white">
        <DonateForm />
      </div>
      <ModernFooter />
    </main>
  );
} 