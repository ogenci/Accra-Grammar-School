import React, { useRef } from "react";
import { motion, useAnimate, useInView } from "framer-motion";

const NO_CLIP = "polygon(0 0, 100% 0, 100% 100%, 0% 100%)";
const BOTTOM_RIGHT_CLIP = "polygon(0 0, 100% 0, 0 0, 0% 100%)";
const TOP_RIGHT_CLIP = "polygon(0 0, 0 100%, 100% 100%, 0% 100%)";
const BOTTOM_LEFT_CLIP = "polygon(100% 100%, 100% 0, 100% 100%, 0 100%)";
const TOP_LEFT_CLIP = "polygon(0 0, 100% 0, 100% 100%, 100% 0)";

const ENTRANCE_KEYFRAMES: Record<string, string[]> = {
  left: [BOTTOM_RIGHT_CLIP, NO_CLIP],
  bottom: [BOTTOM_RIGHT_CLIP, NO_CLIP],
  top: [BOTTOM_RIGHT_CLIP, NO_CLIP],
  right: [TOP_LEFT_CLIP, NO_CLIP],
};

const EXIT_KEYFRAMES: Record<string, string[]> = {
  left: [NO_CLIP, TOP_RIGHT_CLIP],
  bottom: [NO_CLIP, TOP_RIGHT_CLIP],
  top: [NO_CLIP, TOP_RIGHT_CLIP],
  right: [NO_CLIP, BOTTOM_LEFT_CLIP],
};

type UniversityBoxProps = {
  name: string;
  country: string;
};

const UniversityBox = ({ name, country }: UniversityBoxProps) => {
  const [scope, animate] = useAnimate();

  const getNearestSide = (e: React.MouseEvent<HTMLDivElement>) => {
    const box = (e.currentTarget as HTMLElement).getBoundingClientRect();

    const sides = [
      { proximity: Math.abs(box.left - e.clientX), side: "left" },
      { proximity: Math.abs(box.right - e.clientX), side: "right" },
      { proximity: Math.abs(box.top - e.clientY), side: "top" },
      { proximity: Math.abs(box.bottom - e.clientY), side: "bottom" },
    ].sort((a, b) => a.proximity - b.proximity);

    return sides[0].side;
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const side = getNearestSide(e);
    animate(scope.current, { clipPath: ENTRANCE_KEYFRAMES[side] });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const side = getNearestSide(e);
    animate(scope.current, { clipPath: EXIT_KEYFRAMES[side] });
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative grid h-16 w-full place-content-center sm:h-20 md:h-24 bg-[#F2F0E9] cursor-default group"
    >
      <div className="flex flex-col items-center justify-center text-center px-4">
        <span className="font-serif text-2xl sm:text-3xl md:text-4xl text-foreground/70 leading-tight">
          {name}
        </span>
        <span className="mt-2 text-[10px] sm:text-xs uppercase tracking-[0.2em] text-foreground/40">
          {country}
        </span>
      </div>

      <div
        ref={scope}
        style={{ clipPath: BOTTOM_RIGHT_CLIP }}
        className="absolute inset-0 grid place-content-center bg-primary text-primary-foreground transition-colors duration-300"
      >
        <div className="flex flex-col items-center justify-center text-center px-4">
          <span className="font-serif text-2xl sm:text-3xl md:text-4xl leading-tight">
            {name}
          </span>
          <span className="mt-2 text-[10px] sm:text-xs uppercase tracking-[0.2em] text-primary-foreground/70">
            {country}
          </span>
        </div>
      </div>
    </div>
  );
};

export default function Universities() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  const rowOne = [
    { name: "Harvard", country: "United States" },
    { name: "Yale", country: "United States" },
  ];
  const rowTwo = [
    { name: "Oxford", country: "United Kingdom" },
    { name: "Cambridge", country: "United Kingdom" },
    { name: "MIT", country: "United States" },
    { name: "Stanford", country: "United States" },
  ];
  const rowThree = [
    { name: "LSE", country: "United Kingdom" },
    { name: "McGill", country: "Canada" },
    { name: "Ashesi", country: "Ghana" },
  ];
  const rowFour = [
    { name: "NYU", country: "United States" },
    { name: "Toronto", country: "Canada" },
    { name: "Imperial", country: "United Kingdom" },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-32 bg-[#F2F0E9] border-y border-border/50 overflow-hidden"
    >
      <div className="container mx-auto px-6 text-center mb-16 md:mb-24">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-sm font-semibold tracking-[0.3em] text-primary uppercase mb-4 block"
        >
          Class of 2025 Placements
        </motion.span>
        <motion.h3
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl md:text-7xl font-serif text-foreground leading-[1.05]"
        >
          Spiders Go <br className="md:hidden" />
          <span className="italic text-muted-foreground">Everywhere.</span>
        </motion.h3>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-xl mx-auto text-base md:text-lg text-foreground/70 font-light leading-relaxed"
        >
          Meeting the world's most prestigious universities welcoming the next generation
          of AGS graduates.
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="container mx-auto px-6"
      >
        <div className="divide-y border divide-border border-border bg-background">
          <div className="grid grid-cols-2 divide-x divide-border">
            {rowOne.map((u) => (
              <UniversityBox key={u.name} {...u} />
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
            {rowTwo.map((u) => (
              <UniversityBox key={u.name} {...u} />
            ))}
          </div>
          <div className="grid grid-cols-3 divide-x divide-border">
            {rowThree.map((u) => (
              <UniversityBox key={u.name} {...u} />
            ))}
          </div>
          <div className="grid grid-cols-3 divide-x divide-border">
            {rowFour.map((u) => (
              <UniversityBox key={u.name} {...u} />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
