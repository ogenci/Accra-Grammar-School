import { useEffect } from "react";
import SEO from "@/components/seo";
import Header from "@/components/home/header";
import Footer from "@/components/home/footer";
import FinalCta from "@/components/home/final-cta";
import InsightsHero from "@/components/insights/insights-hero";
import FeaturedArticle from "@/components/insights/featured-article";
import ArticlesGrid from "@/components/insights/articles-grid";

export default function InsightsPage() {
  useEffect(() => {
    
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Insights & News | Accra Grammar School Ghana"
        description="Stay updated with the latest news, academic achievements, and insights from Accra Grammar School, a premier international Cambridge school."
      />
      <Header />
      <main>
        <InsightsHero />
        <FeaturedArticle />
        <ArticlesGrid />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
