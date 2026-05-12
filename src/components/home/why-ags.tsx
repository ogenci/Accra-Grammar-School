import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { BookOpen, Globe2, Users, Award, Shield, Heart, ArrowUpRight, type LucideIcon } from "lucide-react";
import whyCurriculum from "@/assets/why-curriculum.png";
import whyThroughtrain from "@/assets/why-throughtrain.png";
import whyGlobal from "@/assets/why-global.png";
import whyFaculty from "@/assets/why-faculty.png";
import whyCharacter from "@/assets/why-character.png";
import whyAccess from "@/assets/why-access.png";

type Feature = {
  number: string;
  icon: LucideIcon;
  title: string;
  description: string;
  image: string;
  tag: string;
};

const features: Feature[] = [
  {
    number: "01",
    icon: BookOpen,
    title: "American Curriculum",
    description:
      "Rigorous, inquiry-based learning that prepares students for the world's most competitive universities.",
    image: whyCurriculum,
    tag: "Academics",
  },
  {
    number: "02",
    icon: Users,
    title: "Through-Train Education",
    description:
      "A seamless journey from Pre-K to Junior High on a single, close-knit campus that feels like family.",
    image: whyThroughtrain,
    tag: "Campus Life",
  },
  {
    number: "03",
    icon: Globe2,
    title: "Global Network",
    description:
      "Over 40 nationalities represented in our student body, cultivating true international mindedness.",
    image: whyGlobal,
    tag: "Community",
  },
  {
    number: "04",
    icon: Award,
    title: "Award-Winning Faculty",
    description:
      "Passionate educators recruited locally and globally, dedicated to each child's individual potential.",
    image: whyFaculty,
    tag: "Faculty",
  },
  {
    number: "05",
    icon: Shield,
    title: "Character Formation",
    description:
      "We focus equally on who our students become, fostering resilience, integrity, and leadership.",
    image: whyCharacter,
    tag: "Values",
  },
  {
    number: "06",
    icon: Heart,
    title: "Access for All",
    description:
      "Founded on the belief that world-class education should be accessible, building a vibrant, diverse community.",
    image: whyAccess,
    tag: "Mission",
  },
];

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const Icon = feature.icon;
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-[10px] bg-primary aspect-[3/4] cursor-pointer"
    >
      {/* Image */}
      <img
        src={feature.image}
        alt={feature.title}
        className="absolute inset-0 h-full w-full object-cover scale-105 transition-all duration-[1400ms] ease-out group-hover:scale-100 group-hover:brightness-110"
      />
      {/* Gradient - strong by default, lifts on hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/55 to-primary/10 transition-opacity duration-700 group-hover:opacity-70" />

      {/* Top row: number + tag */}
      <div className="absolute top-5 left-5 right-5 flex items-start justify-between text-white">
        <span className="font-serif text-2xl text-white/70 tracking-tight">{feature.number}</span>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] border border-white/15">
          <span className="h-1 w-1 rounded-full bg-[#E6C896]" />
          {feature.tag}
        </span>
      </div>

      {/* Bottom content - slides up on hover */}
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-7 text-white">
        <div className="flex items-center gap-3 mb-3">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 backdrop-blur-md border border-white/15 transition-all duration-500 group-hover:bg-[#E6C896] group-hover:text-primary group-hover:border-transparent">
            <Icon className="w-4 h-4" />
          </span>
          <h4 className="font-serif text-[22px] md:text-[24px] leading-tight">{feature.title}</h4>
        </div>
        <div className="overflow-hidden">
          <p className="text-sm md:text-[15px] text-white/85 font-light leading-relaxed max-h-40 opacity-100 translate-y-0 md:max-h-0 md:opacity-0 md:-translate-y-2 transition-all duration-700 ease-out md:group-hover:max-h-40 md:group-hover:opacity-100 md:group-hover:translate-y-0">
            {feature.description}
          </p>
          <div className="mt-4 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#E6C896] opacity-100 md:opacity-0 transition-opacity duration-500 delay-150 md:group-hover:opacity-100">
            Discover
            <ArrowUpRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function WhyAgs() {
  const ref = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div ref={headerRef} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 md:mb-24">
          <div className="lg:col-span-7">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-sm font-semibold tracking-[0.3em] text-primary uppercase mb-4"
            >
              The AGS Edge
            </motion.h2>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="global-section-title"
            >
              Why parents choose <br className="hidden md:block" />
              <span className="italic text-accent">Accra Grammar School.</span>
            </motion.h3>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 text-base md:text-lg text-foreground/70 font-light max-w-xl leading-relaxed"
          >
            We combine rigorous international standards with a nurturing local
            community to prepare students for the complexities of the 21st century.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
