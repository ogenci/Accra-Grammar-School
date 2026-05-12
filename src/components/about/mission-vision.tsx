import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Compass, Globe } from "lucide-react";
import missionBg from "@/assets/mission_bg.png";
import visionBg from "@/assets/vision_bg.png";

export default function MissionVision() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="mission-vision" ref={ref} className="py-28 md:py-40 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20 md:mb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center gap-4 mb-8"
          >
            <span className="text-sm font-semibold tracking-[0.4em] text-primary uppercase">
              Our Core Focus
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.1 }}
            className="global-section-title"
          >
            Purpose & <span className="italic text-accent">Promise.</span>
          </motion.h2>
        </div>

        {/* Cards Grid */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.1 }}
            className="group relative rounded-[40px] overflow-hidden aspect-[3/4] lg:aspect-[2/3] flex flex-col justify-end p-8 md:p-14 shadow-2xl"
          >
            <img 
              src={missionBg} 
              alt="AGS Mission" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/50 to-transparent" />
            
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-8 group-hover:bg-accent group-hover:border-accent transition-all duration-500">
                <Compass className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.4em] text-accent mb-6">Our Mission</h3>
              <p className="text-xl md:text-2xl lg:text-3xl font-serif leading-[1.2] text-white tracking-tight">
                To nurture <span className="italic text-white/70">inquiring</span> and{" "}
                <span className="italic text-white/70">compassionate</span> young people who embrace
                Africa's rich heritage while engaging the world.
              </p>
            </div>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="group relative rounded-[40px] overflow-hidden aspect-[3/4] lg:aspect-[2/3] flex flex-col justify-end p-8 md:p-14 shadow-2xl lg:mt-32"
          >
            <img 
              src={visionBg} 
              alt="AGS Vision" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/50 to-transparent" />
            
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-8 group-hover:bg-accent group-hover:border-accent transition-all duration-500">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.4em] text-accent mb-6">Our Vision</h3>
              <p className="text-xl md:text-2xl lg:text-3xl font-serif leading-[1.2] text-white tracking-tight">
                To inspire learners who celebrate Africa's{" "}
                <span className="italic text-white/70">vibrant heritage</span> with curiosity,
                respect, and unity.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
