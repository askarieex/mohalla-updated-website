import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import MethodologySection from "@/components/MethodologySection";
import Center from "@/components/Center";
import Milestones from "@/components/Milestones";
import Donate from "@/components/Donate";
import Contact from "@/components/Contact";
import ModernFooter from "@/components/ModernFooter";
import ScrollToTop from "@/components/ScrollToTop";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      {/* <About /> */}
      <MethodologySection />
      {/* <Center /> */}
      <Milestones />
      <Donate />
      <Contact />
      <ModernFooter />
      <ScrollToTop />
    </main>
  );
}
