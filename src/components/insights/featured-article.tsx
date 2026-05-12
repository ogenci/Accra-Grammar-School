import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Clock, User } from "lucide-react";
import { useRef } from "react";
import featuredImg from "@/assets/student-arts.png";

export default function FeaturedArticle() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section ref={containerRef} className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-[0.2em] uppercase text-primary mb-4"
          >
            Featured Insight
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            className="h-px w-full max-w-xs bg-border origin-left"
          />
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 group cursor-pointer"
          >
            <div className="relative rounded-[2rem] overflow-hidden aspect-[4/3] shadow-2xl">
              <motion.img 
                style={{ scale: imgScale }}
                src={featuredImg} 
                alt="Featured Article" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-primary/10 transition-colors duration-500 group-hover:bg-transparent" />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="px-3 py-1 rounded-full border border-primary/20 text-xs font-medium tracking-wider uppercase text-primary bg-primary/5">
                Academics
              </span>
              <span className="text-muted-foreground text-sm flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> 5 min read
              </span>
            </div>
            
            <h3 className="text-4xl lg:text-5xl font-serif text-primary mb-6 leading-tight group-hover:text-primary/80 transition-colors cursor-pointer">
              The Evolution of International Education at AGS
            </h3>
            
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              As global paradigms shift, our approach to curriculum design ensures that students aren't just learning facts, but developing the critical faculties needed to thrive in an interconnected world. Explore how our recent framework adaptations are setting new benchmarks.
            </p>

            <div className="flex items-center justify-between border-t border-border pt-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-primary">Dr. Jonathan Mensah</p>
                  <p className="text-xs text-muted-foreground">Head of Academics</p>
                </div>
              </div>
              
              <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-all group">
                Read Article
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
