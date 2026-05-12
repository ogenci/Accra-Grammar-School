import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import bg1 from "@/assets/sky-shot.jpg";
import bg2 from "@/assets/campus-art.png";
import bg3 from "@/assets/campus-library.png";
import bg4 from "@/assets/pathway-primary.png";
import bg5 from "@/assets/pathway-jhs.png";
import bg6 from "@/assets/why-access.png";
import bg7 from "@/assets/why-character.png";
import bg8 from "@/assets/student-1.png";

const universities = [
  { name: "Harvard", logo: "https://logo.clearbit.com/harvard.edu", bg: bg1 },
  { name: "Stanford", logo: "https://logo.clearbit.com/stanford.edu", bg: bg2 },
  { name: "Oxford", logo: "https://logo.clearbit.com/ox.ac.uk", bg: bg3 },
  { name: "Cambridge", logo: "https://logo.clearbit.com/cam.ac.uk", bg: bg4 },
  { name: "Yale", logo: "https://logo.clearbit.com/yale.edu", bg: bg5 },
  { name: "MIT", logo: "https://logo.clearbit.com/mit.edu", bg: bg6 },
  { name: "Princeton", logo: "https://logo.clearbit.com/princeton.edu", bg: bg7 },
  { name: "Ashesi Uni", logo: "https://logo.clearbit.com/ashesi.edu.gh", bg: bg8 },
];

function UniCard({ uni, index }: { uni: { name: string; logo: string; bg: string }, index: number }) {
  const [error, setError] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 + index * 0.05 }}
      className="group relative rounded-[24px] overflow-hidden aspect-[4/5] shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
    >
      <img 
        src={uni.bg} 
        alt={uni.name} 
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" 
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#011B3A]/95 via-[#011B3A]/60 to-[#011B3A]/30 opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="absolute inset-0 p-6 flex flex-col items-center justify-center translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
        <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-4 overflow-hidden group-hover:bg-white transition-colors duration-500 p-3">
          {!error ? (
            <img 
              src={uni.logo} 
              alt={uni.name} 
              className="w-full h-full object-contain grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
              onError={() => setError(true)}
            />
          ) : (
            <span className="text-white group-hover:text-primary font-bold text-lg">{uni.name.charAt(0)}</span>
          )}
        </div>
        <h4 className="text-xl font-serif text-white text-center mb-1">{uni.name}</h4>
        <span className="text-[10px] text-primary uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity duration-500">Alumni</span>
      </div>
    </motion.div>
  );
}

export default function UniversityPrep() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="university-prep" ref={ref} className="py-28 md:py-40 bg-primary text-white overflow-hidden relative">
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-1/4 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-[150px]" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 mb-6"
          >
            <span className="text-sm font-semibold tracking-[0.3em] text-primary uppercase">University Placement</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-7xl font-serif text-white leading-[1.05] mb-8"
          >
            Pathways to the <br />
            <span className="italic text-white/50">world's finest institutions.</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-white/70 font-light leading-relaxed max-w-2xl mx-auto"
          >
            Our rigorous academic framework is designed to seamlessly transition students into top-tier high schools and universities globally. With dedicated placement advisors, we chart a personalized course for every student's ambition.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {universities.map((uni, i) => (
            <UniCard key={uni.name} uni={uni} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
