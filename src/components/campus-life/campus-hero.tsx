import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import campusHeroBg from "@/assets/campus-hero-bg.jpg"; // Placeholder path

export default function CampusHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 };
  
  const y = useSpring(useTransform(scrollYProgress, [0, 1], ["0%", "30%"]), springConfig);
  const textY = useSpring(useTransform(scrollYProgress, [0, 1], ["0%", "80%"]), springConfig);
  const opacity = useSpring(useTransform(scrollYProgress, [0, 0.8], [1, 0]), springConfig);

  return (
    <section ref={containerRef} className="relative h-[80dvh] w-full overflow-hidden bg-primary flex items-center justify-center">
      {/* Cinematic Background Image with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0 w-full h-full z-0">
        <img 
          src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=2000" 
          alt="AGS Campus Life" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/30 to-black/20" />
      </motion.div>

      <motion.div 
        style={{ y: textY, opacity }}
        className="container relative z-10 mx-auto px-6 md:px-12 flex flex-col items-center justify-center text-center pt-24 md:pt-32"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="px-4 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md mb-8 text-white/90 text-[11px] font-bold tracking-[0.3em] uppercase"
        >
          Life at AGS
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-7xl lg:text-9xl font-serif text-white max-w-[1400px] leading-[0.95] tracking-tight mb-8 drop-shadow-2xl"
        >
          Beyond the <span className="italic font-normal text-white/90">Classroom.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-lg md:text-xl text-white/70 max-w-2xl font-light leading-relaxed mb-12"
        >
          Nurturing curious minds, vibrant spirits, and a profound sense of community through an enriched campus experience.
        </motion.p>
      </motion.div>
      
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-white/30"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] font-bold">Discover</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent" />
      </motion.div>
    </section>
  );
}
