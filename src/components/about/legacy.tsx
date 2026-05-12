import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import img1996 from "@/assets/milestone_1996.png";
import img2004 from "@/assets/milestone_2004.png";
import img2012 from "@/assets/milestone_2012.png";

const milestones = [
  {
    year: "1996",
    title: "Modest Beginnings",
    description:
      "Founded by Mrs. Elizabeth Ahenkorah with just 4 staff members and 8 students in a single classroom. This marked the humble genesis of a vision to provide world-class international education.",
    image: img1996,
  },
  {
    year: "2004",
    title: "Campus Expansion",
    description:
      "As our community grew, we expanded our facilities to include a dedicated Junior High School programme, establishing AGS as a comprehensive educational institution.",
    image: img2004,
  },
  {
    year: "2012",
    title: "State-of-the-Art",
    description:
      "Inauguration of our new modern campus, featuring advanced science laboratories, creative studios, and technology hubs to foster 21st-century innovation.",
    image: img2012,
  },
];

export default function Legacy() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="legacy" className="py-28 md:py-40 bg-background overflow-hidden">
      <div className="container mx-auto px-6 md:px-12" ref={ref}>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm font-semibold tracking-[0.3em] text-primary uppercase">Our Journey</span>
            </div>
            <h3 className="global-section-title">
              A legacy of <br />
              <span className="italic text-primary/50">excellence.</span>
            </h3>
          </motion.div>
        </div>

        {/* Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {milestones.map((milestone, i) => (
            <motion.div
              key={milestone.year}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="bg-primary/5 rounded-[10px] overflow-hidden flex flex-col shadow-xl"
            >
              {/* Top Text Content */}
              <div className="p-8 md:p-10 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <h4 className="text-2xl md:text-[28px] font-medium text-primary leading-[1.1] max-w-[200px]">
                    {milestone.title}
                  </h4>
                  <span className="text-sm font-bold text-primary/40">{milestone.year}</span>
                </div>
                
                <p className="global-body mb-12">
                  {milestone.description}
                </p>
                
                <button className="mt-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300 group">
                  <ArrowUpRight className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors" />
                </button>
              </div>

              {/* Bottom Image */}
              <div className="h-[240px] md:h-[280px] w-full overflow-hidden">
                <img 
                  src={milestone.image} 
                  alt={milestone.title} 
                  className="w-full h-full object-cover transition-transform duration-[2s] hover:scale-110" 
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
