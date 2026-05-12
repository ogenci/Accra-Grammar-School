import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Quote, ArrowUpRight, Star } from "lucide-react";
import principalImg from "@/assets/principal-alfred.png";
import bursarImg from "@/assets/bursar.jpg";
import directorImg from "@/assets/founder-elizabeth.png";

export default function Leadership() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const leaders = [
    {
      name: "Mr. Alfred Asare",
      title: "Principal",
      image: principalImg,
      quote: "Our community is dedicated to a well-rounded educational experience. We celebrate diverse learning styles, interests, talents and cultures.",
    },
    {
      name: "Mr. Maxwell Obuobi",
      title: "Bursar",
      image: bursarImg,
      quote: "Ensuring our world-class facilities and programs are sustainably supported for generations of Spiders to come.",
    },
    {
      name: "Mrs. Elizabeth Ahenkorah",
      title: "Founder",
      image: directorImg,
      quote: "Founded on the pillars of knowledge, discipline, and access for all, AGS continues to shape the leaders of tomorrow.",
    },
  ];

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16 md:mb-24"
        >
          <div className="max-w-2xl">
            <h2 className="text-sm font-semibold tracking-[0.3em] text-primary uppercase mb-4">Leadership</h2>
            <h3 className="global-section-title">
              Guided by <br className="hidden md:block" />
              <span className="italic text-muted-foreground">experience and vision.</span>
            </h3>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {leaders.map((leader, i) => (
            <motion.article
              key={leader.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-[10px] bg-primary aspect-[3/4.8] shadow-[0_24px_50px_-22px_rgba(1,27,58,0.32)]"
            >
              <img src={leader.image} alt={leader.name} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/35 to-transparent" />
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white border border-white/15">
                  <span className="h-1 w-1 rounded-full bg-accent" />
                  Principal's Desk
                </span>
                <Star className="w-4 h-4 text-accent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-7 text-white">
                <Quote className="h-5 w-5 text-white/50 mb-3" />
                <p className="font-serif text-[15px] md:text-[16px] italic leading-snug text-white/95">"{leader.quote}"</p>
                <div className="mt-5 flex items-end justify-between gap-4">
                  <div>
                    <h4 className="font-serif text-2xl md:text-3xl leading-tight">{leader.name}</h4>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-white/65 mt-1">{leader.title}</p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
