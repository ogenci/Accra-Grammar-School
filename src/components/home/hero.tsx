import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
// @ts-ignore
import heroVideo from "@/assets/hero-campus.mp4";
import skyShot from "@/assets/sky-shot.jpg";

export default function Hero() {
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
    <section ref={containerRef} className="relative h-[100dvh] w-full overflow-hidden bg-primary flex items-center justify-center">
      <motion.div 
        style={{ y, opacity, scale }}
        className="absolute inset-0 w-full h-full"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={skyShot}
          className="absolute inset-0 w-full h-full object-cover object-center"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-black/30" />
      </motion.div>

      <motion.div 
        style={{ y: textY, opacity }}
        className="container relative z-10 mx-auto px-6 md:px-12 flex flex-col items-center justify-center text-center pt-32 md:pt-40"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md mb-10 text-white/90 text-[13px] font-medium tracking-wide"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
          </span>
          Admissions for 2025–2026 Now Open
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="global-heading text-white mb-8 drop-shadow-2xl"
        >
          An Education <span className="italic font-normal text-white/90">That Travels</span> The World.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="global-body text-white/70 max-w-2xl mb-12"
        >
          Ghana's premier private international school offering the Cambridge curriculum. <br className="hidden sm:block" />
          Cultivating global citizens since 1996 in Accra.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full sm:w-auto"
        >
          <a
            href="#"
            aria-label="Begin Your Application"
            className="group relative inline-flex items-center gap-3 rounded-full bg-white pl-7 pr-6 py-4 text-[13px] font-bold uppercase tracking-[0.15em] text-primary transition-all duration-500 overflow-hidden hover:scale-[1.02] active:scale-[0.98]"
          >
            <span className="relative z-10">Begin Your Application</span>
            <span className="relative z-10 inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary text-white transition-transform duration-500 group-hover:rotate-45">
              <ArrowRight className="w-3 h-3" />
            </span>
            <div className="absolute inset-0 bg-white group-hover:bg-[#f8f5f0] transition-colors duration-500" />
          </a>
          
          <a
            href="#"
            aria-label="Watch Campus Tour Video"
            className="group relative inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 backdrop-blur-md pl-7 pr-6 py-4 text-[13px] font-bold uppercase tracking-[0.15em] text-white transition-all duration-500 overflow-hidden hover:bg-white/10"
          >
            <Play className="w-4 h-4 fill-white group-hover:scale-110 transition-transform duration-500" />
            Watch Campus Tour
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
