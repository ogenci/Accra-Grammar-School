import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { BookOpen, Calculator, Globe2, Cpu, Palette, Languages } from "lucide-react";
import student1 from "@/assets/student-1.png";
import student2 from "@/assets/student-2.png";
import studentArts from "@/assets/student-arts.png";
import studentScience from "@/assets/student-science.png";
import studentDebate from "@/assets/student-debate.png";
import whyCharacter from "@/assets/why-character.png";

const curriculum = [
  {
    title: "English & Literature",
    description: "A rigorous program with literature and grammar as strong components, be ready to read a lot.",
    icon: BookOpen,
    image: student1
  },
  {
    title: "Mathematics",
    description: "Equipping students with the fundamentals to pursue Algebra, Geometry, and Calculus in later years.",
    icon: Calculator,
    image: student2
  },
  {
    title: "Sciences",
    description: "Making students aware of the main disciplines in science, namely Physics, Chemistry, and Biology.",
    icon: Globe2,
    image: studentScience
  },
  {
    title: "Humanities",
    description: "Social studies giving definition to History, Geography, Economics, Civics, and Government.",
    icon: Languages,
    image: studentDebate
  },
  {
    title: "Arts & Culture",
    description: "Visual arts, Music, and Creative arts. Also offering local Ghanaian languages and French.",
    icon: Palette,
    image: studentArts
  },
  {
    title: "Technology",
    description: "Computer-aided designs, building technologies, and a state-of-the-art mandatory computer lab.",
    icon: Cpu,
    image: whyCharacter
  }
];

export default function CoreCurriculum() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="curriculum" ref={ref} className="py-28 md:py-40 bg-white overflow-hidden relative">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-20 md:mb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 mb-6"
          >
            <span className="text-sm font-semibold tracking-[0.3em] text-primary uppercase">Core Curriculum</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-6xl font-serif text-primary leading-[1.05] mb-8"
          >
            A rigorous pursuit of <br />
            <span className="italic text-muted-foreground">academic excellence.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {curriculum.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.08 }}
                className="group relative rounded-[28px] overflow-hidden aspect-[4/5] shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer"
              >
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#011B3A]/95 via-[#011B3A]/60 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-6 group-hover:bg-accent group-hover:border-accent transition-colors duration-500">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="text-2xl font-serif text-white mb-3">{item.title}</h4>
                  <p className="text-sm text-white/80 font-light leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 h-0 group-hover:h-auto overflow-hidden">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
