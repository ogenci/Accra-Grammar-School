import { useEffect } from "react";
import SEO from "@/components/seo";
import Header from "@/components/home/header";
import Hero from "@/components/home/hero";
import TrustStrip from "@/components/home/trust-strip";
import Pathways from "@/components/home/pathways";
import Achievements from "@/components/home/achievements";
import Leadership from "@/components/home/leadership";
import Universities from "@/components/home/universities";
import Voices from "@/components/home/voices";
import CampusTour from "@/components/home/campus-tour";
import ParentVoices from "@/components/home/parent-voices";
import WhyAgs from "@/components/home/why-ags";
import FinalCta from "@/components/home/final-cta";
import Footer from "@/components/home/footer";
import PrincipalMessage from "@/components/home/principal-message";

export default function Home() {
  useEffect(() => {
    // Scroll to top or hash is handled by ScrollToAnchor in App.tsx
  }, []);

  return (
    <main className="min-h-[100dvh] w-full bg-background overflow-x-hidden">
      <SEO 
        title="AGS | Premier International & Cambridge Private School in Ghana"
        description="Looking for the best private school in Ghana? Accra Grammar School offers a world-class Cambridge curriculum for preschool, primary, and high school students."
      />
      <Header />
      <Hero />
      <TrustStrip />
      <Pathways />
      <PrincipalMessage />
      <WhyAgs />
      <Achievements />
      <Leadership />
      <Universities />
      <Voices />
      <CampusTour />
      <ParentVoices />
      <FinalCta />
      <Footer />
    </main>
  );
}
