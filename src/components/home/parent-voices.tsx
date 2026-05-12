import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Quote, Star, Heart } from "lucide-react";
import parentImg1 from "@/assets/parent-1.png";
import parentImg2 from "@/assets/parent-2.png";
import parentImg3 from "@/assets/parent-3.png";

type ParentVoice = {
  id: number;
  name: string;
  role: string;
  quote: string;
  image: string;
};

const parentVoices: ParentVoice[] = [
  {
    id: 1,
    name: "The Mensah Family",
    role: "Parents of 2 AGS students",
    quote: "Accra Grammar School offers a rare combination of rigorous international standards and the genuine warmth of Ghanaian culture. It truly feels like home.",
    image: parentImg1,
  },
  {
    id: 2,
    name: "Mr. J. Thompson",
    role: "International Expatriate",
    quote: "As an expat family, finding a school that balances academic rigor with character formation was our priority. AGS has exceeded every expectation.",
    image: parentImg2,
  },
  {
    id: 3,
    name: "Mrs. A. Davies",
    role: "Parent of AGS Alumna",
    quote: "The foundation my daughter received at AGS was instrumental in her successful admission to one of the world's top-ranked universities.",
    image: parentImg3,
  },
];

function TestimonialCard({ voice, index }: { voice: ParentVoice; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="group relative h-[500px] md:h-[680px] rounded-[16px] overflow-hidden bg-primary shadow-2xl"
    >
      {/* Background Image with Parallax-like scale */}
      <img
        src={voice.image}
        alt={voice.name}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-110"
      />
      
      {/* Dynamic Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent opacity-90 transition-opacity duration-700" />
      
      {/* Top Detail */}
      <div className="absolute top-6 left-6 flex items-center gap-3 z-20">
        <div className="w-8 h-8 rounded-full bg-accent/20 backdrop-blur-md flex items-center justify-center border border-white/10">
          <Heart className="w-4 h-4 text-accent fill-accent/40" />
        </div>
        <span className="text-[10px] uppercase tracking-[0.25em] text-white/60 font-bold">Trusted Partner</span>
      </div>

      {/* Content Reveal Layer */}
      <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-end z-10">
        <motion.div className="transform translate-y-0 transition-transform duration-700 ease-out group-hover:translate-y-[-10px]">
          <div className="mb-6">
            <Quote className="w-8 h-8 text-accent/30 mb-4" />
            <p className="text-white text-lg md:text-xl font-serif italic leading-relaxed tracking-tight">
              "{voice.quote}"
            </p>
          </div>

          <div className="flex items-end justify-between border-t border-white/10 pt-6">
            <div>
              <h4 className="font-serif text-xl text-white mb-1">{voice.name}</h4>
              <p className="text-[9px] uppercase tracking-[0.3em] text-accent/80 font-bold">
                {voice.role}
              </p>
            </div>
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 text-accent fill-accent" />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.article>
  );
}

export default function ParentVoices() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 md:py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl mb-16 md:mb-24">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-sm font-semibold tracking-[0.3em] text-primary uppercase mb-4 block"
          >
            Family Perspectives
          </motion.span>
          <motion.h3
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="global-section-title"
          >
            A partnership <br className="hidden md:block" />
            <span className="italic text-accent">built on trust.</span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 global-body max-w-xl"
          >
            Our parents are more than just families; they are active partners in the educational journey,
            providing the support and community that makes AGS unique.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {parentVoices.map((voice, i) => (
            <TestimonialCard key={voice.id} voice={voice} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
