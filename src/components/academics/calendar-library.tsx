import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CalendarDays, BookOpen } from "lucide-react";
import libraryImg from "@/assets/campus-library.png";

const quarters = [
  { term: "First Quarter", dates: "September – December" },
  { term: "Second Quarter", dates: "January – March" },
  { term: "Third Quarter", dates: "April – June" },
  { term: "Fourth Quarter", dates: "June – August" },
];

export default function CalendarLibrary() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="calendar" ref={ref} className="py-28 md:py-40 bg-[#F8F9FA] relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Academic Calendar Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex flex-col"
          >
            <div className="flex items-center gap-4 mb-8">
              <CalendarDays className="w-6 h-6 text-accent" />
              <span className="text-sm font-semibold tracking-[0.3em] text-primary uppercase">Academic Calendar</span>
            </div>
            
            <h3 className="text-4xl font-serif text-primary mb-6">
              A Semester-Long System.
            </h3>
            
            <p className="text-lg text-foreground/70 font-light leading-relaxed mb-10">
              We operate a semester-long system split into 4 quarters for frequent academic assessments and easier billing cycles. The school year is approximately 38 weeks.
            </p>

            <div className="flex flex-col gap-4">
              {quarters.map((q, i) => (
                <div key={q.term} className="flex items-center justify-between p-6 bg-white border border-black/5 rounded-[20px] hover:shadow-lg transition-all duration-300">
                  <span className="font-serif text-primary text-xl">{q.term}</span>
                  <span className="text-accent font-semibold tracking-wider text-sm uppercase bg-accent/10 px-4 py-2 rounded-full">{q.dates}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Janet C. Rickert Library Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col h-full"
          >
            <div className="flex items-center gap-4 mb-8">
              <BookOpen className="w-6 h-6 text-accent" />
              <span className="text-sm font-semibold tracking-[0.3em] text-primary uppercase">Research & Reading</span>
            </div>

            <div className="relative group rounded-[32px] overflow-hidden flex-1 min-h-[400px] shadow-lg">
              <img 
                src={libraryImg} 
                alt="Janet C. Rickert Children's Library" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#011B3A]/95 via-[#011B3A]/40 to-transparent opacity-90 transition-opacity duration-500" />
              
              <div className="absolute bottom-0 left-0 right-0 p-10">
                <h4 className="text-3xl font-serif text-white mb-4">
                  The Janet C. Rickert Library
                </h4>
                <p className="text-white/80 font-light leading-relaxed mb-8">
                  Our main library houses an extensive collection of fiction and nonfiction for children ages 4-18, including comprehensive electronic book access to foster a deep culture of reading and independent research.
                </p>
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-primary transition-colors duration-300 cursor-pointer">
                  <BookOpen className="w-5 h-5" />
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
