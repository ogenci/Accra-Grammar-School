import { useEffect } from "react";
import SEO from "@/components/seo";
import Header from "@/components/home/header";
import Footer from "@/components/home/footer";
import FinalCta from "@/components/home/final-cta";
import AcademicsHero from "@/components/academics/academics-hero";
import SchoolsStructure from "@/components/academics/schools-structure";
import AcademicPhilosophy from "@/components/academics/academic-philosophy";
import CoreCurriculum from "@/components/academics/core-curriculum";
import CoCurricular from "@/components/academics/co-curricular";
import CounselingSupport from "@/components/academics/counseling-support";
import UniversityPrep from "@/components/academics/university-prep";
import CalendarLibrary from "@/components/academics/calendar-library";

export default function AcademicsPage() {
  useEffect(() => {
    
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Academics & Cambridge Curriculum | Private School in Ghana"
        description="Our rigorous Cambridge academic framework from Preschool through Junior High prepares students for global success at a premier international school in Ghana."
      />
      <Header />
      <main>
        <AcademicsHero />
        <SchoolsStructure />
        <AcademicPhilosophy />
        <CoreCurriculum />
        <CoCurricular />
        <CounselingSupport />
        <UniversityPrep />
        <CalendarLibrary />
      </main>
      <FinalCta />
      <Footer />
    </div>
  );
}
