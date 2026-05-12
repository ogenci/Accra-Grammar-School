import React, { useEffect, useState } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { MapPin, Trophy, GraduationCap, Quote, ArrowUpRight } from 'lucide-react';

// Animated Counter Component
const AnimatedCounter = ({ value, prefix = "", suffix = "", decimals = 0 }: { value: number, prefix?: string, suffix?: string, decimals?: number }) => {
  const [count, setCount] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {prefix}{count.toFixed(decimals)}{suffix}
    </span>
  );
};

const stats = [
  { label: "University Acceptance", value: 100, suffix: "%" },
  { label: "Scholarships Awarded", value: 4.2, suffix: "M+", prefix: "$", decimals: 1 },
  { label: "Global Destinations", value: 24, suffix: "+" },
  { label: "Competition Wins", value: 150, suffix: "+" }
];

const universities = [
  "Oxford", "Harvard", "University of Toronto", "Ashesi", "Imperial College London", "Stanford", "MIT", "Cambridge"
];

const successStories = [
  {
    name: "Kwame A.",
    cohort: "Class of 2024",
    destination: "Harvard University",
    major: "Computer Science",
    quote: "AGS didn't just teach me coding; they taught me how to think globally. The personalized guidance was the key to my Ivy League acceptance.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=1200"
  },
  {
    name: "Amma S.",
    cohort: "Class of 2023",
    destination: "Imperial College London",
    major: "Biomedical Engineering",
    quote: "The state-of-the-art labs and the unwavering support from the faculty gave me the confidence to pursue engineering at a top global tier.",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=1200"
  },
  {
    name: "Kofi B.",
    cohort: "Class of 2022",
    destination: "University of Toronto",
    major: "Architecture",
    quote: "The emphasis on creative arts and community impact helped me build a portfolio that stood out. I felt truly prepared for life in Canada.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=1200"
  }
];

export default function OutcomesMetrics() {
  return (
    <section className="py-32 bg-primary text-white overflow-hidden relative">
      {/* Background styling */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 mix-blend-overlay"></div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center mb-6"
          >
            <span className="text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase">Proven Excellence</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-serif mb-6 tracking-tight"
          >
            Outcomes that <span className="text-muted-foreground italic">Speak</span> for Themselves
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/70 max-w-2xl mx-auto font-light text-lg"
          >
            Premium education is an investment in the future. Our graduates consistently secure placements at the world's most elite institutions, backed by significant scholarship awards.
          </motion.p>
        </div>

        {/* Animated Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-40">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors text-center group"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-muted/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />
              <div className="relative z-10">
                <div className="text-5xl md:text-6xl font-serif text-muted-foreground mb-3 drop-shadow-lg">
                  <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} decimals={stat.decimals} />
                </div>
                <div className="text-sm text-white/70 uppercase tracking-widest font-medium">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Student Success Stories (Premium Image Cards) */}
        <div>
          <div className="flex items-center justify-between mb-12">
            <h3 className="global-section-title text-white">Success Stories</h3>
            <button className="hidden md:flex px-8 py-3 border border-white/20 rounded-full text-white/80 hover:bg-white hover:text-primary transition-all text-sm font-medium items-center gap-2 group">
              <span>View All Alumni Profiles</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="relative h-[600px] rounded-[48px] overflow-hidden group shadow-2xl"
              >
                {/* Background Image with Zoom Effect */}
                <img 
                  src={story.image} 
                  alt={story.name} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[3s] ease-out group-hover:scale-110"
                />
                
                {/* Multi-layered Gradients for Premium Depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-700" />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 via-transparent to-white/5 opacity-50" />
                
                {/* Content Overlay */}
                <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-end">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
                    className="relative z-10"
                  >
                    <Quote className="w-8 h-8 text-muted-foreground/40 mb-5 -ml-2" />
                    
                    <p className="text-lg md:text-xl font-serif text-white leading-tight mb-6 max-w-xl">
                      "{story.quote}"
                    </p>
                    
                    <div className="flex flex-col gap-3 border-t border-white/10 pt-6">
                      <div>
                        <div className="text-lg font-serif text-white mb-0.5">{story.name}</div>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span className="text-muted-foreground text-[10px] font-bold tracking-widest uppercase">{story.destination}</span>
                          <span className="w-1 h-1 rounded-full bg-white/20" />
                          <span className="text-white/60 text-[10px] font-light">{story.major}</span>
                          <span className="w-1 h-1 rounded-full bg-white/20" />
                          <span className="text-white/40 text-[9px] font-light tracking-wide">{story.cohort}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Decorative Accent on Hover */}
                <div className="absolute top-10 right-10 w-2 h-2 rounded-full bg-muted opacity-0 group-hover:opacity-100 transition-opacity shadow-[0_0_15px_rgba(203,178,122,0.8)]" />
              </motion.div>
            ))}
          </div>
          
          <button className="md:hidden mt-10 w-full px-8 py-5 bg-white text-primary rounded-full font-bold transition-all shadow-xl flex items-center justify-center gap-3">
            <span>View All Alumni Profiles</span>
            <ArrowUpRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
}
