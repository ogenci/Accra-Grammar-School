import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Heart, Shield, Users, Sparkles } from "lucide-react";

const houses = [
  { name: "Lion", color: "bg-red-600", text: "text-red-600", value: "Courage", icon: Shield },
  { name: "Eagle", color: "bg-blue-600", text: "text-blue-600", value: "Vision", icon: Users },
  { name: "Leopard", color: "bg-green-600", text: "text-green-600", value: "Agility", icon: Sparkles },
  { name: "Cobra", color: "bg-yellow-500", text: "text-yellow-500", value: "Wisdom", icon: Heart },
];

export default function WellbeingHouses() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="wellbeing" ref={ref} className="py-28 md:py-40 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              className="mb-6"
            >
              <span className="text-sm font-semibold tracking-[0.3em] text-primary uppercase">Pastoral Care</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-serif text-primary mb-10 leading-tight"
            >
              The Heart of our <br />
              <span className="italic text-muted-foreground">Community.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="text-lg text-foreground/60 font-light leading-relaxed mb-12"
            >
              Every student belongs to one of our four historic houses. This structure provides a "small school" feel within our larger community, ensuring every child is known, supported, and celebrated.
            </motion.p>
            
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2">
                <div className="text-3xl font-serif text-primary">10:1</div>
                <div className="text-[11px] uppercase tracking-widest text-primary font-bold">Student-Teacher Ratio</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-serif text-primary">100%</div>
                <div className="text-[11px] uppercase tracking-widest text-primary font-bold">Safe Guarding Compliance</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {houses.map((house, i) => (
                <motion.div
                  key={house.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                  className="group p-10 rounded-[40px] bg-[#F8F9FA] border border-primary/5 hover:border-accent/20 transition-all duration-500"
                >
                  <div className={`w-14 h-14 rounded-2xl ${house.color} flex items-center justify-center mb-8 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                    <house.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-3xl font-serif text-primary mb-2">House {house.name}</h3>
                  <div className={`text-sm font-bold uppercase tracking-widest ${house.text} mb-6`}>
                    {house.value}
                  </div>
                  <p className="text-sm text-foreground/50 leading-relaxed font-light">
                    Fostering healthy competition, leadership development, and cross-grade mentorship.
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
