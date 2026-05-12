import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Book, ShieldCheck, HeartHandshake } from "lucide-react";
import knowledgeImg from "@/assets/why-curriculum.png";
import disciplineImg from "@/assets/why-character.png";
import accessImg from "@/assets/why-access.png";

const values = [
  {
    title: "Knowledge",
    description: "Cultivating a thirst for discovery through a rigorous curriculum and inquiry-based learning.",
    icon: Book,
    number: "01",
    image: knowledgeImg
  },
  {
    title: "Discipline",
    description: "Fostering character, resilience, and personal responsibility as the foundation for future leadership.",
    icon: ShieldCheck,
    number: "02",
    image: disciplineImg
  },
  {
    title: "Access for All",
    description: "Ensuring world-class education remains accessible to a vibrant, diverse community of learners.",
    icon: HeartHandshake,
    number: "03",
    image: accessImg
  }
];

export default function CoreValues() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="values" ref={ref} className="py-28 md:py-40 bg-background overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 md:mb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="text-sm font-semibold tracking-[0.3em] text-primary uppercase">Our Values</span>
            </div>
            <h3 className="global-section-title">
              The pillars that <br />
              <span className="italic text-accent">define us.</span>
            </h3>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-5 lg:col-start-8 flex items-end"
          >
            <p className="global-body">
              Three foundational principles guide every decision, curriculum choice, and interaction within our learning community.
            </p>
          </motion.div>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, i) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 + i * 0.15 }}
                className="group relative rounded-[32px] overflow-hidden aspect-[3/4] md:aspect-[2/3] flex flex-col justify-end p-8 md:p-10 shadow-lg hover:shadow-2xl transition-all duration-700"
              >
                {/* Background Image */}
                <img 
                  src={value.image} 
                  alt={value.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                />
                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/60 to-primary/10 transition-opacity duration-700" />
                
                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:bg-accent group-hover:border-accent group-hover:scale-105 transition-all duration-500">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-6xl font-serif text-white/20 group-hover:text-accent/30 transition-colors duration-500">
                      {value.number}
                    </span>
                  </div>
                  
                  <h4 className="text-2xl md:text-3xl font-serif text-white mb-4">
                    {value.title}
                  </h4>
                  <div>
                    <p className="text-white/80 font-light leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
