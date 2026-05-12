import { useEffect } from "react";
import SEO from "@/components/seo";
import Header from "@/components/home/header";
import Footer from "@/components/home/footer";
import AboutHero from "@/components/about/about-hero";
import Legacy from "@/components/about/legacy";
import MissionVision from "@/components/about/mission-vision";
import CoreValues from "@/components/about/core-values";
import AcademicFramework from "@/components/about/academic-framework";
import Accreditation from "@/components/about/accreditation";
import Leadership from "@/components/about/leadership";
import StudentExperience from "@/components/about/student-experience";
import Facilities from "@/components/about/facilities";
import CommunityDiversity from "@/components/about/community-diversity";
import FinalCta from "@/components/home/final-cta";

export default function AboutPage() {
  useEffect(() => {
    
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="About AGS | Leading Private International School in Ghana"
        description="Discover the rich legacy, mission, and academic framework of Accra Grammar School, the leading Cambridge international school in Accra, Ghana."
      />
      <Header />
      <main>
        <AboutHero />
        <Legacy />
        <Leadership />
        <MissionVision />
        <CoreValues />
        <AcademicFramework />
        <Accreditation />
        <StudentExperience />
        <Facilities />
        <CommunityDiversity />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
