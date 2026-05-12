import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const row1 = [
  "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=60&w=1000",
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=60&w=1000",
  "https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=60&w=1000",
  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=60&w=1000",
];

const row2 = [
  "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=60&w=1000",
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=60&w=1000",
  "https://images.unsplash.com/photo-1525921429624-479b6a26d84d?auto=format&fit=crop&q=60&w=1000",
  "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=60&w=1000",
];

function TickerRow({ images, direction = "left", speed = 40 }: { images: string[], direction?: "left" | "right", speed?: number }) {
  return (
    <div className="flex overflow-hidden group py-4">
      <motion.div
        animate={{
          x: direction === "left" ? [0, "-50%"] : ["-50%", 0],
        }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "linear",
        }}
        className="flex gap-6 lg:gap-8 whitespace-nowrap"
      >
        {[...images, ...images, ...images, ...images].map((url, i) => (
          <div 
            key={i}
            className="relative w-[350px] lg:w-[500px] aspect-[16/10] overflow-hidden rounded-[32px] shadow-lg group/card cursor-pointer flex-shrink-0"
          >
            <img 
              src={url} 
              alt="AGS Life" 
              loading="lazy"
              onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=60&w=1000"; }}
              className="w-full h-full object-cover transition-transform duration-[2s] group-hover/card:scale-110"
            />
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover/card:opacity-100 transition-opacity duration-700" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function CampusGallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="gallery" ref={ref} className="py-28 md:py-40 bg-[#F8F9FA] overflow-hidden">
      <div className="w-full">
        <div className="container mx-auto px-6 md:px-12 text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="mb-6"
          >
            <span className="text-sm font-semibold tracking-[0.3em] text-primary uppercase">Visual Journey</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-serif text-primary"
          >
            Captured <span className="italic text-muted-foreground">Moments.</span>
          </motion.h2>
        </div>

        <div className="space-y-4">
          <TickerRow images={row1} direction="left" speed={60} />
          <TickerRow images={row2} direction="right" speed={70} />
        </div>
        
        </div>
      </section>
  );
}
