import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, MapPin, Mail, Phone, Compass, Calendar } from "lucide-react";
import campusLibrary from "@/assets/campus-library.png";
import labGirl from "@/assets/lab-girl.jpg";
import artStudio from "@/assets/campus-art.png";

export default function CampusTour() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-primary text-white overflow-hidden relative">
      {/* Subtle Noise Texture Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-20 items-center">
          {/* Left: Atmospheric Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:w-[40%]"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8">
              <MapPin className="w-3.5 h-3.5 text-primary" />
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/80">Accra, Ghana</span>
            </div>
            
            <h2 className="text-4xl md:text-7xl font-serif leading-[1.05] mb-8">
              A campus built <br />
              <span className="italic text-white/50">for brilliance.</span>
            </h2>
            
            <p className="text-base md:text-lg text-white/70 font-light mb-10 max-w-xl leading-relaxed">
              Nestled in a serene enclave of Accra, our single campus features state-of-the-art 
              science labs, expansive libraries, and creative studios designed to inspire 
              the next generation.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3 text-primary mb-2">
                  <Compass className="w-4 h-4" />
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold">The Environment</span>
                </div>
                <p className="text-xs text-white/50 leading-relaxed">
                  A secure single-campus community fostering collaboration across all year groups.
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3 text-primary mb-2">
                  <Calendar className="w-4 h-4" />
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Experience AGS</span>
                </div>
                <p className="text-xs text-white/50 leading-relaxed">
                  Join us for a private tour to witness the unique energy of our classrooms.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-6 items-center">
              <a
                href="#"
                className="group relative inline-flex items-center gap-3 rounded-full bg-accent pl-7 pr-6 py-4 text-[13px] font-bold uppercase tracking-[0.15em] text-primary transition-all duration-500 overflow-hidden hover:scale-[1.02]"
              >
                <span className="relative z-10">Schedule a Visit</span>
                <span className="relative z-10 inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary text-white transition-transform duration-500 group-hover:rotate-45">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            </div>
          </motion.div>

          {/* Right: Immersive Visuals - Wider & Shorter */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:w-[60%] relative"
          >
            <div className="flex flex-col sm:grid sm:grid-cols-3 gap-4 sm:h-[550px]">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="h-[500px] sm:h-full relative overflow-hidden rounded-[20px] group shadow-2xl z-10"
              >
                <img 
                  src={campusLibrary} 
                  alt="AGS Library" 
                  className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="h-[500px] sm:h-full relative overflow-hidden rounded-[20px] group shadow-2xl z-20 -mt-32 sm:mt-0"
              >
                <img 
                  src={labGirl} 
                  alt="Science Lab" 
                  className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="h-[500px] sm:h-full relative overflow-hidden rounded-[20px] group shadow-2xl z-30 -mt-32 sm:mt-0"
              >
                <img 
                  src={artStudio} 
                  alt="Art Studio" 
                  className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              </motion.div>
            </div>
            
            {/* Architectural Accent Decoration */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-b-2 border-r-2 border-accent/20 rounded-br-[40px] pointer-events-none hidden md:block" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
