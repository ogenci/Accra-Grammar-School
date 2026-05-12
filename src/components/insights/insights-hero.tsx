import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import insightsBg from "@/assets/campus-library.png";

export default function InsightsHero() {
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
    <section ref={containerRef} className="relative h-[70dvh] w-full overflow-hidden bg-primary flex items-center justify-center">
      {/* Cinematic Background Image with Parallax */}
      <motion.div style={{ y, scale }} className="absolute inset-0 w-full h-full z-0">
        <img 
          src={insightsBg} 
          alt="Insights & News" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/50 to-black/40" />
      </motion.div>

      <motion.div 
        style={{ y: textY, opacity }}
        className="container relative z-10 mx-auto px-6 md:px-12 flex flex-col items-center justify-center text-center pt-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md mb-8 text-white/90 text-[13px] font-medium tracking-wide uppercase"
        >
          News & Perspectives
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-white max-w-[1200px] leading-[0.95] tracking-tight mb-8 drop-shadow-2xl"
        >
          Ideas that <span className="italic font-normal text-white/90">Inspire.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-base md:text-lg text-white/70 max-w-2xl font-light leading-relaxed"
        >
          Discover the latest stories, academic achievements, and thought leadership from the Accra Grammar School community.
        </motion.p>
      </motion.div>
    </section>
  );
}
