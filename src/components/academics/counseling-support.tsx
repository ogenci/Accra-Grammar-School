import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import supportImg from "@/assets/student-1.png";

export default function CounselingSupport() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const pillars = [
    { title: "Individualized Guidance", icon: HeartHandshake, desc: "Personalized support addressing emotional and social needs." },
    { title: "Safe Environment", icon: ShieldCheck, desc: "A secure, inclusive space fostering mutual respect and confidence." },
    { title: "Holistic Wellbeing", icon: Sparkles, desc: "Programs focusing on mental health, mindfulness, and resilience." },
  ];

  return (
    <section id="counseling" ref={ref} className="py-28 md:py-40 bg-[#F8F9FA] overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative rounded-[40px] overflow-hidden aspect-[4/5] shadow-2xl"
          >
            <img 
              src={supportImg} 
              alt="Student Support" 
              className="absolute inset-0 w-full h-full object-cover" 
            />
            {/* Soft overlay */}
            <div className="absolute inset-0 bg-primary/10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col"
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="text-sm font-semibold tracking-[0.3em] text-primary uppercase">Student Support</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-primary leading-[1.05] mb-8">
              Holistic care for <br />
              <span className="italic text-muted-foreground">every student.</span>
            </h2>
            
            <p className="text-lg text-foreground/70 font-light leading-relaxed mb-12">
              Academic rigor must be matched with emotional intelligence and resilience. Our dedicated counseling department ensures that every child receives the pastoral care needed to thrive both inside and outside the classroom.
            </p>

            <div className="space-y-8">
              {pillars.map((pillar, i) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="flex items-start gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-white border border-black/5 shadow-sm flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <h4 className="text-xl font-serif text-primary mb-2">{pillar.title}</h4>
                      <p className="text-foreground/60 font-light leading-relaxed text-sm">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
