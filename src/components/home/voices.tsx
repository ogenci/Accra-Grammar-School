import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Play, Quote } from "lucide-react";
import student1 from "@/assets/student-1.png";
import student2 from "@/assets/student-2.png";
import student3 from "@/assets/student-3.png";

type Voice = {
  id: number;
  name: string;
  role: string;
  quote: string;
  image: string;
};

const voices: Voice[] = [
  { 
    id: 1, 
    name: "David K.", 
    role: "Grade 8 • Joined 2018", 
    quote: "AGS didn't just teach me to pass exams; it taught me to think critically and lead with compassion.", 
    image: student1 
  },
  { 
    id: 2, 
    name: "Sarah M.", 
    role: "Grade 6 • Joined 2020", 
    quote: "Moving to Ghana was intimidating, but the AGS community embraced me immediately.", 
    image: student2 
  },
  { 
    id: 3, 
    name: "Kwame O.", 
    role: "Grade 11 • Joined 2015", 
    quote: "The leadership opportunities here gave me the confidence to apply to top global universities.", 
    image: student3 
  },
];

function VoiceCard({ voice, index }: { voice: Voice; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative aspect-[3/5.2] rounded-[12px] overflow-hidden bg-primary cursor-pointer border border-white/5 shadow-2xl"
    >
      {/* Background Image */}
      <img
        src={voice.image}
        alt={voice.name}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105 group-hover:blur-[1px]"
      />
      
      {/* Subtle Depth Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/10 to-transparent opacity-90 transition-opacity duration-700" />
      
      {/* Top Badge - Glassmorphism */}
      <div className="absolute top-5 left-5 right-5 flex justify-between items-start z-30">
        <div className="px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center gap-2">
          <Play className="w-3 h-3 fill-white text-white" />
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-white">Watch Story</span>
        </div>
      </div>

      {/* Content Layer */}
      <div className="absolute inset-0 p-8 flex flex-col justify-end z-20">
        <div className="transform translate-y-0 transition-transform duration-700 ease-out group-hover:translate-y-[-10px]">
          {/* Quote Reveal - Always visible on mobile */}
          <div className="overflow-hidden mb-6">
            <div className="max-h-40 opacity-100 md:max-h-0 md:opacity-0 md:group-hover:max-h-40 md:group-hover:opacity-100 transition-all duration-700 ease-out">
              <p className="text-white/80 text-sm md:text-base font-light italic leading-relaxed">
                "{voice.quote}"
              </p>
            </div>
          </div>

          <h4 className="font-serif text-2xl md:text-3xl text-white mb-2 group-hover:text-accent transition-colors duration-500">
            {voice.name}
          </h4>
          <div className="flex items-center gap-3">
            <p className="text-[10px] uppercase tracking-[0.3em] text-accent/80 font-bold">
              {voice.role}
            </p>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Voices() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 md:py-32 bg-[#F2F0E9] overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header - Unified with other sections */}
        <div className="max-w-4xl mb-16 md:mb-24">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-sm font-semibold tracking-[0.3em] text-primary uppercase mb-4 block"
          >
            Community Stories
          </motion.span>
          <motion.h3
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-7xl font-serif text-foreground leading-[1.05]"
          >
            Voices of <br className="hidden md:block" />
            <span className="italic text-muted-foreground">Accra Grammar School.</span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 text-base md:text-lg text-foreground/70 font-light max-w-xl leading-relaxed"
          >
            Experience the impact of our educational framework through the stories
            of those who call our campus home.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
          {voices.map((voice, i) => (
            <VoiceCard key={voice.id} voice={voice} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
