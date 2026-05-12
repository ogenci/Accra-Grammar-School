import { useEffect } from "react";
import SEO from "@/components/seo";
import Header from "@/components/home/header";
import Footer from "@/components/home/footer";
import ContactHero from "@/components/contact/contact-hero";
import ContactContent from "@/components/contact/contact-content";

export default function ContactPage() {
  useEffect(() => {
    
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Contact Us | Accra Grammar School Ghana"
        description="Get in touch with Accra Grammar School, the leading international private school in Ghana. Contact our admissions team today."
      />
      <Header />
      <main>
        <ContactHero />
        <ContactContent />
      </main>
      <Footer />
    </div>
  );
}
