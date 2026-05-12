import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Quote } from "lucide-react";
import principalImg from "@/assets/principal-alfred.png";

export default function PrincipalMessage() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 md:py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Image side */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative aspect-[4/7.5] md:aspect-[4/5] rounded-[20px] overflow-hidden shadow-2xl">
              <img 
                src={principalImg} 
                alt="Principal of AGS" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent rounded-[20px] -z-10 hidden md:block" />
          </motion.div>

          {/* Content side */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-full lg:w-1/2 flex items-center"
          >
            <div className="h-[80%] flex flex-col justify-center">
              <span className="text-sm font-semibold tracking-[0.3em] text-primary uppercase mb-4 block">
                Leadership Perspective
              </span>
              
              <h2 className="global-section-title mb-8">
                "We don't just teach subjects; we <span className="italic text-accent">nurture the human spirit</span> to impact the world."
              </h2>
              
              <div className="space-y-6 global-body">
                <p>
                  At Accra Grammar School, we believe that every child possesses a unique brilliance. Our American international curriculum provides the foundation for that brilliance to grow into global leadership.
                </p>
                <p>
                  Our commitment remains steadfast: to cultivate citizens of the world who are academically elite, deeply compassionate, and resilient enough to lead in the 21st century.
                </p>
              </div>

              <div className="mt-12">
                <p className="font-serif text-2xl text-foreground">Ms. Alfred Asare</p>
                <p className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold mt-2">
                  Principal & Head of School
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
