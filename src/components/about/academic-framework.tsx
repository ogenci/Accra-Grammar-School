import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, BookOpen, FlaskConical, Palette } from "lucide-react";

const stages = [
  {
    title: "Early Childhood",
    ages: "Ages 4–6",
    description: "Inquiry-based play, foundational literacy, and nurturing social-emotional development in a safe, stimulating environment.",
    icon: BookOpen,
  },
  {
    title: "Primary School",
    ages: "Grades 1–6",
    description: "Rigorous core academics in Math, English, Science, and Social Studies, complemented by arts, technology, and physical education.",
    icon: FlaskConical,
  },
  {
    title: "Junior High School",
    ages: "Grades 7–9",
    description: "Advanced subject specialization, critical thinking, and preparation for competitive global high school transitions.",
    icon: GraduationCap,
  },
];

export default function AcademicFramework() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="framework" ref={ref} className="py-28 md:py-40 bg-background overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="max-w-4xl mb-20 md:mb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 mb-8"
          >
            <span className="text-sm font-semibold tracking-[0.3em] text-primary uppercase">
              Curriculum
            </span>
          </motion.div>
          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.1 }}
            className="global-section-title mb-8"
          >
            American Standards, <br />
            <span className="italic text-muted-foreground">Global Reach.</span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="global-body max-w-2xl"
          >
            Our American-based international curriculum is designed to meet the highest global benchmarks while nurturing each student's individual strengths.
          </motion.p>
        </div>

        {/* Stages - horizontal cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-primary/10 rounded-[28px] overflow-hidden">
          {stages.map((stage, i) => {
            const Icon = stage.icon;
            return (
              <motion.div
                key={stage.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.3 + i * 0.12 }}
                className={`group p-10 md:p-12 bg-background hover:bg-primary/5 transition-colors duration-500 ${
                  i < stages.length - 1 ? "md:border-r border-b md:border-b-0 border-primary/10" : ""
                }`}
              >
                <div className="flex items-center justify-between mb-10">
                  <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center group-hover:bg-accent transition-colors duration-500">
                    <Icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary px-3 py-1.5 rounded-full bg-accent/10">
                    {stage.ages}
                  </span>
                </div>
                <h4 className="text-2xl md:text-3xl font-serif text-primary mb-5">{stage.title}</h4>
                <p className="text-foreground/60 font-light leading-relaxed">
                  {stage.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
