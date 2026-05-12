import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import preschoolImg from "@/assets/pathway-preschool.png";
import primaryImg from "@/assets/pathway-primary.png";
import jhsImg from "@/assets/pathway-jhs.png";

const schools = [
  {
    title: "Pre-School",
    ages: "Ages 4 - 6",
    grades: "Early Years",
    description: "Our Pre-school provides a nurturing environment where foundational play and wonder guide early cognitive and social development.",
    image: preschoolImg,
  },
  {
    title: "Primary School",
    ages: "Ages 6 - 12",
    grades: "Grades 1 - 6",
    description: "Focusing on core skills, academic rigor, and character building, our Primary section instills a deep curiosity and love for learning.",
    image: primaryImg,
  },
  {
    title: "Junior High",
    ages: "Ages 13 - 16",
    grades: "Grades 7 - 9",
    description: "Preparing students for global high school transitions with rigorous academics, identity formation, and complex discovery.",
    image: jhsImg,
  },
];

export default function SchoolsStructure() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="structure" ref={ref} className="py-28 md:py-40 bg-white overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 md:mb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="text-sm font-semibold tracking-[0.3em] text-primary uppercase">Our Schools</span>
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif text-primary leading-[1.05]">
              Structured for <br />
              <span className="italic text-muted-foreground">specialized growth.</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-5 lg:col-start-8 flex items-end"
          >
            <p className="text-lg text-foreground/60 font-light leading-relaxed">
              Our academic enterprise is organized into 3 sections. Each is headed by a dedicated Principal, ensuring specialized developmental focus at every stage of a child's journey.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {schools.map((school, i) => {
            const schoolId = school.title.toLowerCase().replace(" ", "-");
            return (
              <motion.div
                key={school.title}
                id={schoolId === "pre-school" ? "foundation" : schoolId}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                className="group relative rounded-[32px] overflow-hidden aspect-[1/1.35] md:aspect-[2/3] shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer scroll-mt-24"
              >
                <img 
                  src={school.image} 
                  alt={school.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#011B3A]/95 via-[#011B3A]/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="absolute top-0 right-0 p-8 flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-[-10px] group-hover:translate-y-0">
                  <span className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white text-xs font-semibold tracking-wider border border-white/20">
                    {school.ages}
                  </span>
                  <span className="px-4 py-2 bg-accent rounded-full text-primary text-xs font-bold tracking-wider">
                    {school.grades}
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-6 group-hover:bg-accent group-hover:border-accent transition-colors duration-500">
                    <span className="text-lg font-serif text-white">0{i + 1}</span>
                  </div>
                  
                  <h3 className="text-3xl font-serif text-white mb-4 transition-colors duration-500">
                    {school.title}
                  </h3>
                  <p className="text-white/80 font-light leading-relaxed text-sm transition-colors duration-500">
                    {school.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
