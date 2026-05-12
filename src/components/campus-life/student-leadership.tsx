import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MessageSquare, Users, Globe, Target } from "lucide-react";

export default function StudentLeadership() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="leadership" ref={ref} className="py-28 md:py-40 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-28">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                { title: "Student Council", icon: MessageSquare, desc: "A platform for every grade level to influence school policy and campus initiatives." },
                { title: "Prefect Guild", icon: Users, desc: "Senior students demonstrating exceptional character and mentoring their younger peers." },
                { title: "Service Learning", icon: Globe, desc: "Direct engagement with local communities to solve real-world challenges." },
                { title: "Young Entrepreneurs", icon: Target, desc: "Pitch competitions and business incubation for aspiring change-makers." }
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                  className="p-8 rounded-[32px] bg-[#F8F9FA] hover:shadow-xl transition-all duration-500 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center mb-6 group-hover:bg-accent transition-colors duration-500">
                    <item.icon className="w-5 h-5 text-primary group-hover:text-white" />
                  </div>
                  <h3 className="text-xl font-serif text-primary mb-3">{item.title}</h3>
                  <p className="text-sm text-foreground/50 leading-relaxed font-light">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              className="mb-8"
            >
              <span className="text-sm font-semibold tracking-[0.3em] text-primary uppercase">Empowerment</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-serif text-primary mb-10 leading-tight"
            >
              Shaping the <br />
              <span className="italic text-muted-foreground">Global Citizen.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="text-lg text-foreground/60 font-light leading-relaxed mb-10"
            >
              At AGS, leadership isn't a title; it's an action. We empower our students to take ownership of their environment and find their voice in a global context.
            </motion.p>
            
            <motion.button
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
              className="px-10 py-5 bg-primary text-white rounded-full font-bold uppercase tracking-widest text-xs hover:bg-accent transition-all duration-500 shadow-xl"
            >
              Explore Student Initiatives
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
