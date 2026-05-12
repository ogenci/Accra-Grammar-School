import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Microscope, Palette, Cpu, Dumbbell, BookOpen, Wifi } from "lucide-react";
import labImg from "@/assets/lab-girl.jpg";
import artImg from "@/assets/campus-art.png";
import techImg from "@/assets/student-science.png";
import sportsImg from "@/assets/student-sports.png";
import libraryImg from "@/assets/campus-library.png";
import classroomImg from "@/assets/student-2.png";

const facilities = [
  { title: "Science Laboratories", detail: "2 fully equipped labs for physics, chemistry, and biology practicals.", icon: Microscope, image: labImg },
  { title: "Creative Studios", detail: "Dedicated spaces for visual arts, music, and performing arts.", icon: Palette, image: artImg },
  { title: "Technology Hub", detail: "High-speed computer labs with coding and robotics stations.", icon: Cpu, image: techImg },
  { title: "Sports Complex", detail: "Multi-purpose courts, football pitch, and indoor fitness area.", icon: Dumbbell, image: sportsImg },
  { title: "Library & Media", detail: "Modern resource centre with 5,000+ titles and digital access.", icon: BookOpen, image: libraryImg },
  { title: "Smart Classrooms", detail: "Interactive whiteboards and Wi-Fi-enabled learning spaces.", icon: Wifi, image: classroomImg },
];

export default function Facilities() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="facilities" ref={ref} className="py-28 md:py-40 bg-primary text-white overflow-hidden relative">
      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px]" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="max-w-4xl mb-20 md:mb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 mb-8"
          >
            <span className="text-sm font-semibold tracking-[0.3em] text-primary uppercase">Campus</span>
          </motion.div>
          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.1 }}
            className="global-section-title text-white mb-8"
          >
            A campus designed <br />
            <span className="italic text-accent">for innovation.</span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-white/60 font-light leading-relaxed max-w-2xl"
          >
            Our infrastructure is a pedagogical tool, designed to inspire curiosity and facilitate complex discovery across every discipline.
          </motion.p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {facilities.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.08 }}
                className="group relative rounded-[28px] overflow-hidden aspect-square md:aspect-[4/5] shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer"
              >
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#011B3A]/95 via-[#011B3A]/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-4 group-hover:bg-accent group-hover:border-accent transition-colors duration-500">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="text-xl font-serif text-white mb-2">{item.title}</h4>
                  <p className="text-sm text-white/80 font-light leading-relaxed">{item.detail}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
