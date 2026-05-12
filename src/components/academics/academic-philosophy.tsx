import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function AcademicPhilosophy() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="philosophy" ref={ref} className="py-28 md:py-40 bg-[#F8F9FA] relative overflow-hidden">
      {/* Decorative ambient elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] -translate-x-1/2 translate-y-1/3" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="text-sm font-semibold tracking-[0.3em] text-primary uppercase">Our Philosophy</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-primary leading-[1.1] mb-8">
              A foundation built on <br />
              <span className="italic text-muted-foreground">time-tested principles.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-6 lg:col-start-7 flex flex-col justify-center"
          >
            <div className="p-10 md:p-12 bg-white rounded-[32px] shadow-[0_20px_40px_-15px_rgba(1,27,58,0.05)] border border-black/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-bl-full" />
              
              <p className="text-xl md:text-2xl text-primary font-serif leading-relaxed mb-8 relative z-10">
                "We are a grammar school, and we embrace the spirit of true time-tested traditional learning principles."
              </p>
              
              <p className="text-lg text-foreground/70 font-light leading-relaxed relative z-10">
                While remaining rooted in foundational academic rigor, we seamlessly incorporate new trends in education and advanced educational technologies essential for the development of today's children. This dual approach ensures our students are both intellectually grounded and future-ready.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
