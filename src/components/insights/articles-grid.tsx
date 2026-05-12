import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, Search } from "lucide-react";
import { useState } from "react";
import img1 from "@/assets/student-science.png";
import img2 from "@/assets/campus-art.png";
import img3 from "@/assets/student-sports.png";
import img4 from "@/assets/student-debate.png";
import img5 from "@/assets/why-global.png";
import img6 from "@/assets/pathway-university.png";

const categories = ["All", "Academics", "Student Life", "Leadership", "Events"];

const articles = [
  {
    id: 1,
    title: "Advancements in our STEM Curriculum",
    excerpt: "Integrating new robotics modules to prepare students for the technological demands of the future.",
    category: "Academics",
    date: "Oct 12, 2026",
    image: img1,
  },
  {
    id: 2,
    title: "The Annual Art & Culture Exhibition",
    excerpt: "Celebrating the vibrant creativity and diverse cultural heritage of our student body.",
    category: "Events",
    date: "Sep 28, 2026",
    image: img2,
  },
  {
    id: 3,
    title: "Building Character Through Sports",
    excerpt: "How our updated athletics program focuses on teamwork, resilience, and physical wellbeing.",
    category: "Student Life",
    date: "Sep 15, 2026",
    image: img3,
  },
  {
    id: 4,
    title: "Model UN: Cultivating Global Voices",
    excerpt: "AGS students recently participated in the international Model UN, bringing home several delegation awards.",
    category: "Leadership",
    date: "Aug 30, 2026",
    image: img4,
  },
  {
    id: 5,
    title: "Global Exchange Program Expansion",
    excerpt: "New partnerships with schools in Europe and Asia are opening doors for deeper cross-cultural immersion.",
    category: "Academics",
    date: "Aug 14, 2026",
    image: img5,
  },
  {
    id: 6,
    title: "University Placements for the Class of '26",
    excerpt: "A look at the outstanding university offers received by our graduating cohort this year.",
    category: "Student Life",
    date: "Jul 22, 2026",
    image: img6,
  },
];

export default function ArticlesGrid() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredArticles = articles.filter((article) => {
    const matchesCategory = activeCategory === "All" || article.category === activeCategory;
    const matchesSearch = 
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="py-20 bg-background/50">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Header & Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="max-w-xl">
            <h2 className="text-4xl font-serif text-primary mb-4">Latest Insights</h2>
            <p className="text-muted-foreground">
              Browse through our collection of stories, announcements, and perspectives from the AGS community.
            </p>
          </div>
          
          <div className="flex flex-col md:flex-row gap-6 w-full lg:w-auto items-start md:items-center">
            {/* Search Bar */}
            <div className="relative w-full md:w-64 shrink-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search insights..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    activeCategory === category
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "bg-primary/5 text-primary hover:bg-primary/10"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Grid or Empty State */}
        {filteredArticles.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {filteredArticles.map((article, idx) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group cursor-pointer flex flex-col"
              >
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] mb-6">
                  <img 
                    src={article.image} 
                    alt={article.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary uppercase tracking-wider shadow-sm">
                    {article.category}
                  </div>
                </div>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                  <Calendar className="w-4 h-4" />
                  {article.date}
                </div>
                
                <h3 className="text-2xl font-serif text-primary mb-3 leading-snug group-hover:text-primary/80 transition-colors">
                  {article.title}
                </h3>
                
                <p className="text-muted-foreground text-base leading-relaxed mb-6 flex-grow">
                  {article.excerpt}
                </p>
                
                <div className="flex items-center text-sm font-bold text-primary tracking-wide uppercase mt-auto">
                  Read More 
                  <ArrowUpRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-20 text-center"
          >
            <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center mx-auto mb-6 text-primary/40">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-serif text-primary mb-2">No articles found</h3>
            <p className="text-muted-foreground">Try adjusting your search or category filters.</p>
            <button 
              onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}
              className="mt-6 text-primary font-bold uppercase tracking-widest text-sm hover:underline"
            >
              Clear all filters
            </button>
          </motion.div>
        )}
        
        {/* Load More (Visual only for now) */}
        {filteredArticles.length > 0 && (
          <div className="mt-20 flex justify-center">
            <button className="px-8 py-3 rounded-full border border-primary/20 text-primary font-semibold hover:bg-primary/5 transition-colors">
              Load More Articles
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
