import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import heroImg from "@/assets/pathway-primary.png";

export default function AcademicsHero() {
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
      {/* Parallax Background */}
      <motion.div style={{ y, opacity, scale }} className="absolute inset-0 w-full h-full">
        <img 
          src={heroImg} 
          alt="Accra Grammar School Academics" 
          className="absolute inset-0 w-full h-full object-cover object-center" 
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
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
          </span>
          Academics
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-white max-w-[1400px] leading-[0.95] tracking-tight mb-8 drop-shadow-2xl"
        >
          Different <span className="italic font-normal text-white/90">Directions.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-base md:text-lg text-white/70 max-w-2xl font-light leading-relaxed"
        >
          From a staff of 4 members and 8 students at our founding, we have grown to over 700 students. We don't just teach specific knowledge, we cultivate lifelong learners with a global worldview.
        </motion.p>
      </motion.div>
    </section>
  );
}
