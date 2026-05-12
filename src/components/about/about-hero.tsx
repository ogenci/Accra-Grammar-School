import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import aboutHeroBg from "@/assets/about-hero-bg.jpg";

export default function AboutHero() {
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
      {/* Cinematic Background Image with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0 w-full h-full z-0">
        <img 
          src={aboutHeroBg} 
          alt="AGS Campus" 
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
          className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md mb-10 text-white/90 text-[13px] font-medium tracking-wide uppercase"
        >
          Established 1996
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="global-heading text-white mb-8 drop-shadow-2xl"
        >
          A Legacy of <span className="italic font-normal text-white/90">Excellence.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="global-body text-white/70 max-w-2xl mb-12"
        >
          Nurturing global leaders through a continuum of discovery, <br className="hidden sm:block" />
          rich heritage, and uncompromising international standards.
        </motion.p>
      </motion.div>
    </section>
  );
}
