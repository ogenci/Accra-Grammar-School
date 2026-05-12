import { motion } from "framer-motion";
import { Award, Users, BookOpen, Microscope, Shield, GraduationCap } from "lucide-react";

const stats = [
  { label: "Our Legacy", value: "Est. 1996", icon: Award },
  { label: "Student Body", value: "700+ Students", icon: Users },
  { label: "Expert Faculty", value: "80+ Staff Members", icon: GraduationCap },
  { label: "Academic Excellence", value: "338 B.E.C.E. Score", icon: Award },
  { label: "Campus Safety", value: "80+ Security Cameras", icon: Shield },
  { label: "Modern Facilities", value: "2 Large Laboratories", icon: Microscope },
  { label: "Curriculum", value: "Cambridge Accredited", icon: BookOpen },
  { label: "Academic Success", value: "98% College Rate", icon: GraduationCap },
];

export default function TrustStrip() {
  return (
    <section className="bg-primary text-primary-foreground py-6 border-y border-white/5 overflow-hidden relative">
      {/* Decorative gradients for edge fading - deeper and more subtle */}
      <div className="absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-primary via-primary/80 to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-48 bg-gradient-to-l from-primary via-primary/80 to-transparent z-10" />

      <div className="flex whitespace-nowrap overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 45, // Slower for ultra-premium feel
              ease: "linear",
            },
          }}
          className="flex shrink-0 items-center gap-12 md:gap-24 px-4 md:px-8"
        >
          {/* First set of stats */}
          {[...stats, ...stats].map((stat, i) => (
            <div
              key={`${stat.label}-${i}`}
              className="flex items-center gap-4 group cursor-default"
            >
              <div className="flex flex-col items-start leading-none">
                <span className="text-lg md:text-xl font-serif text-white tracking-tight group-hover:text-accent transition-colors duration-500">
                  {stat.value}
                </span>
                <span className="text-[8px] uppercase tracking-[0.4em] text-white/20 font-bold group-hover:text-white/50 transition-colors duration-500 mt-1">
                  {stat.label}
                </span>
              </div>
              {/* Refined vertical divider */}
              <div className="h-3 w-[1px] bg-white/10 mx-4 md:mx-12 rotate-[15deg] opacity-30" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
