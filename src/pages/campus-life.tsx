import { useEffect } from "react";
import SEO from "@/components/seo";
import Header from "@/components/home/header";
import Footer from "@/components/home/footer";
import FinalCta from "@/components/home/final-cta";
import CampusHero from "@/components/campus-life/campus-hero";
import DailyRhythm from "@/components/campus-life/daily-rhythm";
import CoCurricular from "@/components/campus-life/co-curricular";
import WellbeingHouses from "@/components/campus-life/wellbeing-houses";
import DiningExperience from "@/components/campus-life/dining-experience";
import StudentLeadership from "@/components/campus-life/student-leadership";
import CampusGallery from "@/components/campus-life/campus-gallery";

export default function CampusLifePage() {
  useEffect(() => {
    
  }, []);

  return (
    <div className="min-h-screen bg-background selection:bg-accent/30">
      <SEO 
        title="Campus Life | Private International School Experience in Ghana"
        description="Explore student life at AGS. From co-curricular activities and sports to our wellbeing programs, experience the best private school campus in Accra, Ghana."
      />
      <Header />
      <main>
        <CampusHero />
        <DailyRhythm />
        <CoCurricular />
        <WellbeingHouses />
        <DiningExperience />
        <StudentLeadership />
        <CampusGallery />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
