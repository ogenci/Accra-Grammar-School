import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";
import heroImg from "@/assets/admissions/hero.png";

export default function AdmissionsHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 };
  
  const y = useSpring(useTransform(scrollYProgress, [0, 1], ["0%", "30%"]), springConfig);
  const textY = useSpring(useTransform(scrollYProgress, [0, 1], ["0%", "100%"]), springConfig);
  const opacity = useSpring(useTransform(scrollYProgress, [0, 0.8], [1, 0]), springConfig);
  const scale = useSpring(useTransform(scrollYProgress, [0, 1], [1, 1.05]), springConfig);

  return (
    <section ref={containerRef} className="relative h-[80dvh] w-full overflow-hidden bg-primary flex items-center justify-center">
      {/* Cinematic Background with Parallax */}
      <motion.div 
        style={{ y, opacity, scale }}
        className="absolute inset-0 w-full h-full z-0"
      >
        <img 
          src={heroImg} 
          alt="Admissions at AGS" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-black/30" />
      </motion.div>

      <motion.div 
        style={{ y: textY, opacity }}
        className="container relative z-10 mx-auto px-6 md:px-12 flex flex-col items-center justify-center text-center pt-24 md:pt-32"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md mb-10 text-white/90 text-[13px] font-medium tracking-wide"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-muted opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-muted"></span>
          </span>
          Admissions for 2026 Now Open
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="global-heading text-white mb-8 drop-shadow-2xl"
        >
          Where Future <span className="italic font-normal text-white/90">Leaders</span> Begin.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="global-body text-white/70 max-w-2xl mb-12"
        >
          An elite education designed to nurture character, curiosity, <br className="hidden sm:block" />
          and global ambition. Your child's legacy starts here.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full sm:w-auto"
        >
          <a
            href="#"
            className="group relative inline-flex items-center gap-3 rounded-full bg-white pl-7 pr-6 py-4 text-[13px] font-bold uppercase tracking-[0.15em] text-primary transition-all duration-500 overflow-hidden hover:scale-[1.02] active:scale-[0.98]"
          >
            <span className="relative z-10">Start Application</span>
            <span className="relative z-10 inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary text-white transition-transform duration-500 group-hover:rotate-45">
              <ArrowRight className="w-3 h-3" />
            </span>
            <div className="absolute inset-0 bg-white group-hover:bg-[#f8f5f0] transition-colors duration-500" />
          </a>
          
          <a
            href="#"
            className="group relative inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 backdrop-blur-md pl-7 pr-6 py-4 text-[13px] font-bold uppercase tracking-[0.15em] text-white transition-all duration-500 overflow-hidden hover:bg-white/10"
          >
            Book A Private Tour
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
