import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Heart, Compass, GraduationCap, Trophy, Music, Code } from "lucide-react";
import student1 from "@/assets/student-1.png";
import student2 from "@/assets/student-2.png";
import student3 from "@/assets/student-3.png";
import studentArts from "@/assets/student-arts.png";
import studentSports from "@/assets/student-sports.png";
import studentDebate from "@/assets/student-debate.png";

const experiences = [
  { title: "Wellbeing", detail: "Holistic social-emotional support systems for every student.", icon: Heart, image: student1 },
  { title: "40+ Clubs", detail: "From robotics and coding to debate and performing arts.", icon: Code, image: student2 },
  { title: "Athletics", detail: "Competitive sports programmes fostering teamwork and discipline.", icon: Trophy, image: studentSports },
  { title: "Arts & Culture", detail: "Music, drama, and visual arts integrated into the curriculum.", icon: Music, image: studentArts },
  { title: "Leadership", detail: "Student council, mentorship, and community service initiatives.", icon: Compass, image: studentDebate },
  { title: "University Prep", detail: "Guidance for Ivy League, UK, and top Ghanaian universities.", icon: GraduationCap, image: student3 },
];

export default function StudentExperience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" ref={ref} className="py-28 md:py-40 bg-[#F8F6F1] overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 md:mb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="text-sm font-semibold tracking-[0.3em] text-primary uppercase">Student Journey</span>
            </div>
            <h3 className="text-4xl md:text-6xl lg:text-7xl font-serif text-primary leading-[1.05]">
              More than academics, <br />
              <span className="italic text-muted-foreground">a life of discovery.</span>
            </h3>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-5 lg:col-start-8 flex items-end"
          >
            <p className="text-lg text-foreground/60 font-light leading-relaxed">
              We nurture the whole child, ensuring academic rigor is balanced with physical wellbeing, creative expression, and social development.
            </p>
          </motion.div>
        </div>

        {/* Experiences Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {experiences.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.08 }}
                className="group relative rounded-[28px] overflow-hidden aspect-square md:aspect-[4/5] shadow-md hover:shadow-xl transition-all duration-500 cursor-pointer"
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
                  <h4 className="text-2xl font-serif text-white mb-2">{item.title}</h4>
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
