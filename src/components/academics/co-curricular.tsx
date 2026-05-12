import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import artsImg from "@/assets/student-arts.png";
import sportsImg from "@/assets/student-sports.png";
import debateImg from "@/assets/student-debate.png";
import roboticsImg from "@/assets/student-science.png";

const activities = [
  { title: "Athletics & Sports", image: sportsImg, category: "Physical Wellbeing" },
  { title: "Visual & Performing Arts", image: artsImg, category: "Creative Expression" },
  { title: "Debate & Model UN", image: debateImg, category: "Global Leadership" },
  { title: "Robotics & STEM", image: roboticsImg, category: "Innovation" },
];

export default function CoCurricular() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="co-curricular" ref={ref} className="py-28 md:py-40 bg-white overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 md:mb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="text-sm font-semibold tracking-[0.3em] text-primary uppercase">Beyond The Classroom</span>
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif text-primary leading-[1.05]">
              Co-curricular <br />
              <span className="italic text-muted-foreground">opportunities.</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-4 lg:col-start-9 flex items-end"
          >
            <p className="text-lg text-foreground/60 font-light leading-relaxed">
              We believe education extends far beyond textbooks. With over 40 active clubs and societies, every student is encouraged to discover their passion.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {activities.map((activity, i) => (
            <motion.div
              key={activity.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
              className="group relative rounded-[24px] overflow-hidden aspect-[1/2] shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer"
            >
              <img 
                src={activity.image} 
                alt={activity.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#011B3A]/90 via-[#011B3A]/20 to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-accent text-[10px] font-bold uppercase tracking-[0.2em] block mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {activity.category}
                </span>
                <h3 className="text-xl font-serif text-white">{activity.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
