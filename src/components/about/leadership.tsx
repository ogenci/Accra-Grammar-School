import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import founderImg from "@/assets/founder-elizabeth.png";
import preschoolImg from "@/assets/pathway-preschool.png";
import primaryImg from "@/assets/pathway-primary.png";
import jhsImg from "@/assets/pathway-jhs.png";

const facultyHeads = [
  { 
    name: "Mr. Jonathan Asante",
    role: "Head of Early Childhood",
    focus: "Nurturing foundational growth through play-based inquiry and emotional intelligence.", 
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800" 
  },
  { 
    name: "Dr. Sarah Boateng",
    role: "Head of Primary School",
    focus: "Building academic rigor and character through structured core learning.", 
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800" 
  },
  { 
    name: "Mr. Michael Owusu",
    role: "Head of Junior High School",
    focus: "Preparing globally competitive students for high school transitions.", 
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800" 
  },
];

export default function Leadership() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="leadership" ref={ref} className="py-28 md:py-40 bg-background overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <span className="text-sm font-semibold tracking-[0.3em] text-primary uppercase">Leadership & Faculty</span>
        </motion.div>

        {/* Founder Feature */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 mb-24 md:mb-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.1 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <h3 className="global-section-title mb-12">
              "Every child who walks through our gates is treated as part of our{" "}
              <span className="italic text-accent">extended family.</span>"
            </h3>
            <div className="space-y-6 global-body max-w-2xl">
              <p>
                Under Mrs. Ahenkorah's leadership, AGS has grown from a visionary start-up with just 4 staff and 8 students into an institutional leader in international education across West Africa.
              </p>
              <p>
                The management structure is unique: each school section is overseen by a dedicated Faculty Head, ensuring specialized developmental focus at every stage of a child's journey.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="lg:col-span-5 lg:col-start-8"
          >
            <div className="relative group rounded-[40px] overflow-hidden aspect-[4/5] shadow-2xl w-full">
              <img 
                src={founderImg} 
                alt="Mrs. Elizabeth Ahenkorah" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h4 className="text-3xl font-serif text-white mb-2">Mrs. Elizabeth Ahenkorah</h4>
                <p className="text-[11px] uppercase tracking-[0.4em] text-accent font-bold mb-6">Founder & Proprietress</p>
                <p className="text-sm text-white/80 font-light leading-relaxed">
                  A visionary educator who has dedicated nearly three decades to making world-class international education accessible in Ghana.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Faculty Heads */}
        <div className="mt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center justify-between mb-12"
          >
            <h4 className="global-section-title">
              Faculty <span className="italic text-accent">Heads</span>
            </h4>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {facultyHeads.map((head, i) => (
              <motion.div
                key={head.name}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
                className="group relative rounded-[32px] overflow-hidden aspect-[4/5] shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
              >
                <img 
                  src={head.image} 
                  alt={head.name} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent mb-2">
                    {head.role}
                  </div>
                  <h5 className="text-2xl font-serif text-white">
                    {head.name}
                  </h5>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
