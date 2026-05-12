import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Music, Palette, Trophy, Users, Globe, Code } from "lucide-react";

const activities = [
  {
    category: "Sports",
    items: [
      { name: "Football", description: "Competitive leagues and recreational play on our natural grass pitch.", image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=600" },
      { name: "Swimming", description: "Technique and endurance training in our 25m semi-Olympic pool.", image: "https://images.unsplash.com/photo-1530549387633-f71f9911bc03?auto=format&fit=crop&q=80&w=600" },
      { name: "Tennis", description: "Focus on agility and precision on our newly refurbished courts.", image: "https://images.unsplash.com/photo-1622279457486-62dcc4a4bd13?auto=format&fit=crop&q=80&w=600" }
    ]
  },
  {
    category: "The Arts",
    items: [
      { name: "Orchestra", description: "Classical and contemporary training across a full range of instruments.", image: "https://images.unsplash.com/photo-1465821185615-20b3c2fbf41b?auto=format&fit=crop&q=80&w=600" },
      { name: "Visual Arts", description: "From sculpture to digital media in our light-filled art studios.", image: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&q=80&w=600" },
      { name: "Drama & Theatre", description: "Annual productions and public speaking mastery.", image: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&q=80&w=600" }
    ]
  },
  {
    category: "Clubs",
    items: [
      { name: "Robotics", description: "Building the future through STEM and creative engineering.", image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=600" },
      { name: "Global Issues", description: "Debating international affairs and local community impact.", image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&q=80&w=600" },
      { name: "Culinary Arts", description: "Understanding nutrition through the craft of international cooking.", image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=600" }
    ]
  }
];

export default function CoCurricular() {
  const [activeTab, setActiveTab] = useState(activities[0].category);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="activities" ref={ref} className="py-28 md:py-40 bg-[#F8F9FA] overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-20">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              className="mb-6"
            >
              <span className="text-sm font-semibold tracking-[0.3em] text-primary uppercase">Enrichment</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-serif text-primary"
            >
              Beyond the <br />
              <span className="italic text-muted-foreground text-primary/60">Curriculum.</span>
            </motion.h2>
          </div>

          <div className="flex flex-wrap gap-4">
            {activities.map((tab) => (
              <button
                key={tab.category}
                onClick={() => setActiveTab(tab.category)}
                className={`px-8 py-4 rounded-full text-sm font-bold uppercase tracking-widest transition-all duration-500 border ${
                  activeTab === tab.category
                    ? "bg-primary text-white border-primary"
                    : "bg-white text-primary border-primary/10 hover:border-accent"
                }`}
              >
                {tab.category}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {activities
              .find((a) => a.category === activeTab)
              ?.items.map((item, i) => (
                <div key={item.name} className="group flex flex-col">
                  <div className="relative aspect-[4/5] rounded-[24px] overflow-hidden mb-8 shadow-lg">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1544717297-fa95b33979d7?auto=format&fit=crop&q=60&w=600"; }}
                      className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  </div>
                  <h3 className="text-2xl font-serif text-primary mb-3">{item.name}</h3>
                  <p className="text-foreground/60 font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
