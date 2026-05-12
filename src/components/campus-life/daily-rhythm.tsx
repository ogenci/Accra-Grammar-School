import { useRef } from "react";
import { motion, useInView, useScroll, useTransform, useSpring } from "framer-motion";
import { Coffee, BookOpen, Users, Palette, Trophy, Home } from "lucide-react";

const schedule = [
  {
    time: "07:30",
    title: "Arrival & Morning Greeting",
    description: "Students are welcomed by name, fostering a sense of belonging from the very first moment.",
    icon: Home,
    image: "https://images.unsplash.com/photo-1544717297-fa95b33979d7?auto=format&fit=crop&q=60&w=800"
  },
  {
    time: "08:15",
    title: "The Inquiry Session",
    description: "Deep-dive academic blocks focused on core curriculum through collaborative problem-solving.",
    icon: BookOpen,
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=60&w=800"
  },
  {
    time: "12:00",
    title: "Family-Style Dining",
    description: "Staff and students share healthy meals, practicing social graces and building community bonds.",
    icon: Coffee,
    image: "https://images.unsplash.com/photo-1547573854-74d2a71d0826?auto=format&fit=crop&q=60&w=800"
  },
  {
    time: "13:30",
    title: "Creative Exploration",
    description: "Afternoons dedicated to the arts, music, and design thinking in our state-of-the-art studios.",
    icon: Palette,
    image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&q=60&w=800"
  },
  {
    time: "15:30",
    title: "Athletics & Clubs",
    description: "Competitive sports and specialized interest clubs like Robotics, Chess, and Drama.",
    icon: Trophy,
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=60&w=800"
  }
];

function RhythmItem({ item, idx }: { item: any, idx: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const yImage = useTransform(smoothProgress, [0, 1], [50, -50]);
  const yText = useTransform(smoothProgress, [0, 1], [-20, 20]);
  const opacity = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <motion.div
      ref={containerRef}
      style={{ opacity }}
      className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-24 ${
        idx % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
      } lg:mb-32 last:mb-0`}
    >
      {/* Image Card */}
      <div className="w-full lg:w-1/2">
        <motion.div 
          style={{ y: yImage }}
          className="relative aspect-[16/10] rounded-[32px] overflow-hidden group"
        >
          <img 
            src={item.image} 
            alt={item.title} 
            className="w-full h-[120%] object-cover absolute top-[-10%] transition-transform duration-[2s] group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-700" />
        </motion.div>
      </div>

      {/* Text Content */}
      <motion.div 
        style={{ y: yText }}
        className="w-full lg:w-1/2 flex flex-col items-start text-left"
      >
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary">
            <item.icon className="w-6 h-6" strokeWidth={1.5} />
          </div>
          <span className="text-xl font-bold text-primary tracking-widest">{item.time}</span>
        </div>
        <h3 className="text-2xl md:text-3xl font-serif text-primary mb-6">{item.title}</h3>
        <p className="text-lg text-foreground/60 font-light leading-relaxed max-w-md">
          {item.description}
        </p>
      </motion.div>
    </motion.div>
  );
}

export default function DailyRhythm() {
  const containerRef = useRef(null);
  const inView = useInView(containerRef, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  return (
    <section id="rhythm" ref={containerRef} className="py-28 md:py-40 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-20 md:mb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="mb-6"
          >
            <span className="text-sm font-semibold tracking-[0.3em] text-primary uppercase">The Rhythm</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-serif text-primary leading-tight"
          >
            A Day in the <span className="italic text-muted-foreground">AGS Life.</span>
          </motion.h2>
        </div>

        <div className="relative">
          {/* Vertical Line - Premium Glowing Path */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-primary/5 -translate-x-1/2 overflow-visible">
            {/* The active path with glow */}
            <motion.div 
              style={{ height: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]) }}
              className="absolute top-0 left-0 w-full bg-accent shadow-[0_0_15px_rgba(var(--accent-rgb),0.5)]"
            >
              {/* Leading Glow Dot */}
              <motion.div 
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-accent shadow-[0_0_10px_#C5A059] ring-4 ring-accent/20"
              />
            </motion.div>
          </div>

          <div className="space-y-24 lg:space-y-0">
            {schedule.map((item, idx) => (
              <RhythmItem key={idx} item={item} idx={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
