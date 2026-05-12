import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, BookOpen, Sparkles, Compass, GraduationCap } from "lucide-react";
import preschoolImg from "@/assets/pathway-preschool.png";
import primaryImg from "@/assets/pathway-primary.png";
import jhsImg from "@/assets/pathway-jhs.png";
import uniImg from "@/assets/pathway-university.png";

type JourneyCard = {
  stage: string;
  age: string;
  description: string;
  image: string;
  color: string;
};

const journey: JourneyCard[] = [
  {
    stage: "Early Childhood",
    age: "Ages 3–5",
    description: "Foundational development in mathematical, creative, and language skills within our Oyibi-based campus.",
    image: preschoolImg,
    color: "rgba(1, 27, 58, 0.85)", // Deep Blue
  },
  {
    stage: "Primary School",
    age: "Grades 1–5",
    description: "American international standards meeting local excellence to build critical thinkers and global citizens.",
    image: primaryImg,
    color: "rgba(0, 169, 184, 0.85)", // Cyan/Teal
  },
  {
    stage: "Junior High",
    age: "Grades 6–8",
    description: "Our 'Future Framework' prepares students for global leadership through social and applied learning.",
    image: jhsImg,
    color: "rgba(230, 200, 150, 0.9)", // Gold/Cream
  },
  {
    stage: "Beyond AGS",
    age: "Future Ready",
    description: "A seamless transition from Oyibi to the world's most prestigious high schools and universities.",
    image: uniImg,
    color: "rgba(1, 27, 58, 0.85)", // Deep Blue
  },
];

function JourneyCard({ card, index }: { card: JourneyCard; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.75, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-[10px] bg-primary aspect-[2/3] md:aspect-[3/6.7] cursor-pointer"
    >
      <img
        src={card.image}
        alt={card.stage}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
      />
      
      {/* Dark Blue Gradient Overlay - Always visible on mobile, hover on desktop */}
      <div 
        className="absolute inset-0 bg-gradient-to-t from-[#011B3A]/95 via-[#011B3A]/80 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-700 ease-out h-full"
      />
      
      {/* Default Gradient Overlay - Hidden on mobile as we use the blue gradient instead */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 md:opacity-100 md:group-hover:opacity-0 transition-opacity duration-700" />
      
      <div className="absolute inset-0 p-8 md:p-10 flex flex-col z-20">
        {/* Top: Stage Badge */}
        <div className="flex items-start justify-between">
          <span className="text-[10px] uppercase tracking-[0.4em] text-white/80 group-hover:text-accent font-bold transition-colors duration-500">
            Stage 0{index + 1}
          </span>
        </div>

        <div className="mt-auto overflow-hidden">
          {/* Content Group */}
          <div className="transform translate-y-0 group-hover:translate-y-[-10px] transition-transform duration-700 ease-[0.22,1,0.36,1]">
            <h4 className="font-serif text-2xl md:text-3xl text-white leading-tight mb-3 transition-colors duration-500">
              {card.stage}
            </h4>
            
            <div className="max-h-60 opacity-100 md:max-h-0 md:opacity-0 md:group-hover:max-h-60 md:group-hover:opacity-100 transition-all duration-700 delay-100 ease-out">
              <p className="text-sm md:text-base text-white/80 font-light leading-relaxed mb-6">
                {card.description}
              </p>
              <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] font-bold text-accent border-b border-accent/20 pb-1 hover:border-accent transition-colors">
                Explore Program
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Pathways() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section ref={containerRef} className="py-24 md:py-32 bg-[#F2F0E9] overflow-hidden">
      <div ref={headerRef} className="container mx-auto px-6 md:px-12 mb-16 md:mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 max-w-2xl">
            <h2 className="text-sm font-semibold tracking-[0.3em] text-primary uppercase mb-4">Educational Pathways</h2>
            <h3 className="global-section-title">
              A continuum of <br className="hidden md:block" />
              <span className="italic text-accent">growth and discovery.</span>
            </h3>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 text-base md:text-lg text-foreground/70 font-light max-w-xl leading-relaxed"
          >
            Every stage of an AGS education is intentionally designed to build upon the last, creating a seamless path from first steps to global citizenship.
          </motion.p>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 md:gap-8">
          {journey.map((card, i) => (
            <JourneyCard key={card.stage} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
