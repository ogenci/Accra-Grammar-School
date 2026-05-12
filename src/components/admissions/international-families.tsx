import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Plane, Home, Languages, HeartHandshake, Ship } from 'lucide-react';

const supportItems = [
  {
    icon: Plane,
    title: "Visa & Entry Support",
    description: "Our dedicated liaison officer provides end-to-end guidance for student visas and residency permits for accompanying parents.",
    image: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&q=80&w=1200"
  },
  {
    icon: Ship,
    title: "Relocation Assistance",
    description: "From finding premium housing to local logistics, we partner with specialized relocation experts to settle your family in Accra.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1200"
  },
  {
    icon: Home,
    title: "Elite Boarding Care",
    description: "For students traveling solo, our boarding houses provide 24/7 pastoral care, weekend excursions, and a secure home away from home.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1200"
  },
  {
    icon: Languages,
    title: "EAL & Language Support",
    description: "Intensive English as an Additional Language (EAL) support ensures non-native speakers quickly reach academic fluency.",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=1200"
  },
  {
    icon: HeartHandshake,
    title: "Global Onboarding",
    description: "Personalized 'Buddy Systems' and international parent mixers ensure your family feels connected from day one.",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=1200"
  },
  {
    icon: Globe,
    title: "Digital Integration",
    description: "Remote assessments and virtual interviews allow families to complete the entire enrollment process from their home country.",
    image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&q=80&w=1200"
  }
];

export default function InternationalFamilies() {
  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-12">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <span className="text-xs font-semibold tracking-[0.25em] text-secondary uppercase">Global Citizenship</span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-serif text-primary leading-[1.1] mb-6"
            >
              A Home for <br/>
              <span className="text-muted-foreground italic">International</span> Families.
            </motion.h2>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-md"
          >
            <p className="text-lg text-primary/60 font-light leading-relaxed">
              Moving across borders requires more than just a school, it requires a partner. We provide the logistical clarity and emotional reassurance international families need to thrive in Ghana.
            </p>
          </motion.div>
        </div>

        {/* Support Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {supportItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="group relative h-[450px] rounded-[48px] overflow-hidden shadow-2xl border border-primary/5"
            >
              {/* Background Image */}
              <img 
                src={item.image} 
                alt={item.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[3s] ease-out group-hover:scale-110"
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-700" />
              
              {/* Content */}
              <div className="absolute inset-0 p-10 flex flex-col justify-end">
                <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-6 group-hover:bg-muted group-hover:border-muted transition-all duration-500">
                  <item.icon className="w-5 h-5 text-white" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-serif text-white mb-3">{item.title}</h3>
                <p className="text-white/60 text-sm font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Global Hub CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 p-12 rounded-[48px] bg-primary text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10"
        >
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[80px] translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          
          <div className="relative z-10">
            <h3 className="font-serif text-3xl mb-4">Relocating from Abroad?</h3>
            <p className="text-white/60 font-light max-w-xl">
              Download our "International Family Relocation Guide" or book a 1-on-1 virtual consultation with our Global Admissions Liaison.
            </p>
          </div>
          
          <div className="relative z-10 flex flex-col sm:flex-row gap-4 shrink-0">
            <button className="px-8 py-4 bg-white text-primary rounded-full font-bold hover:bg-muted hover:text-white transition-all">
              Download Relocation Guide
            </button>
            <button className="px-8 py-4 bg-transparent border border-white/30 text-white rounded-full font-bold hover:bg-white/10 transition-all">
              Book Virtual Consultation
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
