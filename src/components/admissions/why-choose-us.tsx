import React from 'react';
import { motion } from 'framer-motion';
import { Users, Target, Globe, GraduationCap, Heart, ShieldCheck, Lightbulb, Award } from 'lucide-react';

const differentiators = [
  {
    icon: Users,
    title: "Small Class Sizes",
    description: "An intentional 10:1 ratio ensures every voice is heard, creating an intimate environment where no student falls through the cracks."
  },
  {
    icon: Target,
    title: "Personalized Learning",
    description: "We abandon the one-size-fits-all model, tailoring academic pathways to accelerate your child's unique strengths and passions."
  },
  {
    icon: Globe,
    title: "Global Curriculum",
    description: "Integrating the rigor of Cambridge with the inquiry of IB, we develop agile thinkers prepared for borderless opportunities."
  },
  {
    icon: GraduationCap,
    title: "University Success",
    description: "Our dedicated guidance team consistently secures placements and scholarships at the world’s most selective institutions."
  },
  {
    icon: Heart,
    title: "Character Development",
    description: "Excellence without empathy is incomplete. We cultivate integrity, resilience, and a profound sense of global responsibility."
  },
  {
    icon: ShieldCheck,
    title: "Safety & Wellbeing",
    description: "A secure, modern campus paired with proactive emotional support systems ensures your child learns in total confidence."
  },
  {
    icon: Lightbulb,
    title: "Innovation & Tech",
    description: "State-of-the-art makerspaces and advanced STEM integration prepare students not just to use technology, but to build it."
  },
  {
    icon: Award,
    title: "Elite Faculty",
    description: "Our educators are hand-selected global specialists, deeply invested in inspiring curiosity and unlocking extraordinary potential."
  }
];

export default function WhyChooseUs() {
  return (
    <section id="why-ags" className="py-32 bg-[#F7F3EC] overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <span className="text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase">The Persuasion Core</span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="global-section-title"
            >
              Why Families Choose <br className="hidden md:block" />
              <span className="text-accent italic">Accra Grammar School.</span>
            </motion.h2>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-md"
          >
            <p className="text-lg text-primary/70 leading-relaxed font-light">
              We don't just provide an education; we guarantee a transformation. By focusing on emotional reassurance and tangible outcomes, we build an environment where exceptional futures are shaped daily.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {differentiators.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="group"
            >
              <div className="bg-white p-8 rounded-[24px] shadow-[0_10px_40px_-15px_rgba(1,27,58,0.04)] hover:shadow-[0_20px_50px_-15px_rgba(1,27,58,0.08)] transition-all duration-500 h-full border border-white/60 relative overflow-hidden flex flex-col">
                {/* Decorative subtle background gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-muted/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-12 h-12 rounded-full bg-background border border-border flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-muted/30 transition-all duration-500">
                    <item.icon className="w-5 h-5 text-primary group-hover:text-muted-foreground transition-colors duration-500" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-serif text-primary mb-3">{item.title}</h3>
                  <p className="text-sm text-primary/60 leading-relaxed font-light flex-grow">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
