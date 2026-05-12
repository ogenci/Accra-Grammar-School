import { useEffect } from "react";
import SEO from "@/components/seo";
import Header from "@/components/home/header";
import Footer from "@/components/home/footer";
import AdmissionsHero from "@/components/admissions/admissions-hero";
import TrustSignals from "@/components/admissions/trust-signals";
import WhyChooseUs from "@/components/admissions/why-choose-us";
import EnrollmentProcess from "@/components/admissions/enrollment-process";
import OutcomesMetrics from "@/components/admissions/outcomes-metrics";
import InternationalFamilies from "@/components/admissions/international-families";
import AdmissionsTestimonials from "@/components/admissions/admissions-testimonials";
import CampusTours from "@/components/admissions/campus-tours";
import TuitionInvestment from "@/components/admissions/tuition-investment";
import StudentLife from "@/components/admissions/student-life";
import AdmissionsContact from "@/components/admissions/admissions-contact";
import AdmissionsFAQ from "@/components/admissions/admissions-faq";
import AdmissionsCTA from "@/components/admissions/admissions-cta";
import LeadCapture from "@/components/admissions/lead-capture";

export default function AdmissionsPage() {
  useEffect(() => {
    
  }, []);

  return (
    <div className="min-h-screen bg-background selection:bg-secondary/30">
      <SEO 
        title="Admissions | Apply to Accra Grammar School (AGS) Ghana"
        description="Join Accra Grammar School, an elite international private school in Ghana. Explore our admissions process, tuition, and apply today for the Cambridge curriculum."
      />
      <Header />
      <main>
        {/* ... existing sections ... */}
        <AdmissionsHero />
        <TrustSignals />
        <EnrollmentProcess />
        <WhyChooseUs />
        <OutcomesMetrics />
        <AdmissionsTestimonials />
        <TuitionInvestment />
        <StudentLife />
        <AdmissionsContact />
        <AdmissionsFAQ />
      </main>
      <Footer />
      
      {/* Lead Capture Overlays (Sticky & Exit Intent) */}
      <LeadCapture />
    </div>
  );
}
