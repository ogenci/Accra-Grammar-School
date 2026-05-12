import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: "40+", label: "Nationalities" },
  { value: "700+", label: "Global Alumni" },
  { value: "3", label: "School Sections" },
  { value: "28", label: "Years of Heritage" },
];

export default function CommunityDiversity() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="community" ref={ref} className="py-28 md:py-40 bg-white overflow-hidden">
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
              <span className="text-sm font-semibold tracking-[0.3em] text-primary uppercase">Global Citizenship</span>
            </div>
            <h3 className="global-section-title">
              A diverse home <br />
              <span className="italic text-accent">for world citizens.</span>
            </h3>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-5 lg:col-start-8 flex items-end"
          >
            <p className="text-lg text-foreground/60 font-light leading-relaxed">
              Our campus is a microcosm of the world, students and faculty from across the globe come together to celebrate heritage, foster understanding, and build lifelong bonds.
            </p>
          </motion.div>
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 border border-primary/10 rounded-[28px] overflow-hidden">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
              className={`py-12 md:py-16 px-6 text-center ${
                i < stats.length - 1 ? "border-r border-primary/10" : ""
              } ${i < 2 ? "border-b md:border-b-0 border-primary/10" : ""}`}
            >
              <div className="text-4xl md:text-6xl font-serif text-primary leading-none mb-4">
                {stat.value}
              </div>
              <p className="text-[10px] md:text-[11px] uppercase tracking-[0.25em] font-bold text-muted-foreground">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
