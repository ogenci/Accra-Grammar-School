import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Utensils, Heart, Leaf, Users } from "lucide-react";

export default function DiningExperience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="dining" ref={ref} className="py-28 md:py-40 bg-primary text-white overflow-hidden relative">
      {/* Ambient decorative elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/2" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-20 md:mb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="mb-8"
          >
            <span className="text-xs font-semibold tracking-[0.4em] text-primary uppercase">Dining & Nutrition</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-serif leading-[1.1] mb-10"
          >
            The <span className="italic text-white/50">Extended Family</span> Table.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-white/60 font-light leading-relaxed"
          >
            Dining at AGS is more than just a meal; it's a core educational experience. We believe that shared meals are the foundation of community, where social skills are polished and bonds are forged.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1 }}
            className="relative rounded-[40px] overflow-hidden aspect-square lg:aspect-[4/5] shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1547573854-74d2a71d0826?auto=format&fit=crop&q=80&w=1200" 
              alt="Dining at AGS" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
          </motion.div>

          <div className="space-y-12">
            {[
              { 
                title: "Nutrition-First", 
                desc: "Chef-prepared menus focused on brain health, balanced energy, and seasonal local ingredients.",
                icon: Leaf
              },
              { 
                title: "Social Graces", 
                desc: "Practicing mindfulness, table etiquette, and meaningful conversation in a semi-formal setting.",
                icon: Utensils
              },
              { 
                title: "Diverse Palette", 
                desc: "Weekly international menus that introduce students to the flavors of Africa and the wider world.",
                icon: Globe
              },
              { 
                title: "Sustainable Living", 
                desc: "Focus on zero-waste initiatives and understanding the farm-to-table journey.",
                icon: Heart
              }
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                className="flex items-start gap-8 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:border-accent transition-all duration-500">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-serif mb-3">{item.title}</h3>
                  <p className="text-white/50 font-light leading-relaxed max-w-sm">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { Globe } from "lucide-react";
