import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Map, Video, Box, Microscope, Palette, Trophy, Home, ArrowRight } from 'lucide-react';

const facilities = [
  {
    icon: Microscope,
    title: "Innovation Labs",
    description: "State-of-the-art science and robotics labs where theory meets experimentation.",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=800"
  },
  {
    icon: Palette,
    title: "Creative Arts Center",
    description: "An inspiring space for visual arts, music production, and theatrical performance.",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800"
  },
  {
    icon: Trophy,
    title: "Athletic Complex",
    description: "Olympic-standard sports facilities fostering teamwork and physical excellence.",
    image: "https://images.unsplash.com/photo-1526232759583-26f1b96f73c0?auto=format&fit=crop&q=80&w=800"
  },
  {
    icon: Home,
    title: "Premium Boarding",
    description: "A home away from home with world-class amenities and 24/7 pastoral care.",
    image: "https://images.unsplash.com/photo-1555854816-80dc12417724?auto=format&fit=crop&q=80&w=800"
  }
];

export default function CampusExperience() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [0.95, 1]);

  return (
    <section ref={containerRef} className="py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <span className="text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase">Immersive Environment</span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-serif text-primary leading-[1.1] mb-6"
            >
              The <span className="text-muted-foreground italic">Environment</span> <br/>
              Behind the Excellence.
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
              Parents buy environment and feeling. Our campus is designed to be a safe, inspiring haven where children don't just study, they belong.
            </p>
          </motion.div>
        </div>

        {/* Scroll-based storytelling / Facility Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
          {facilities.map((facility, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative h-[500px] rounded-[40px] overflow-hidden shadow-2xl"
            >
              <img 
                src={facility.image} 
                alt={facility.title}
                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
              
              <div className="absolute bottom-0 left-0 right-0 p-10 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-6">
                  <facility.icon className="w-6 h-6 text-muted-foreground" />
                </div>
                <h3 className="text-3xl font-serif mb-4">{facility.title}</h3>
                <p className="text-white/70 font-light opacity-0 group-hover:opacity-100 transition-opacity duration-500 leading-relaxed">
                  {facility.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive / Virtual Experience Block */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Virtual Tour Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative h-[400px] rounded-[48px] bg-primary overflow-hidden group shadow-2xl"
          >
            <div className="absolute inset-0">
              <img 
                src="https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80&w=800" 
                className="w-full h-full object-cover opacity-40 mix-blend-overlay group-hover:scale-105 transition-transform duration-[2s]"
                alt="Virtual Tour"
              />
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-12">
              <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-8 shadow-2xl">
                <Video className="w-8 h-8 text-white" fill="white" />
              </div>
              <h3 className="text-4xl font-serif text-white mb-4">360° Virtual Tour</h3>
              <p className="text-white/60 font-light mb-8 max-w-sm">Experience our campus from anywhere in the world. Includes drone footage and interactive interiors.</p>
              <button className="px-8 py-4 bg-white text-primary rounded-full font-bold hover:bg-muted hover:text-white transition-all flex items-center space-x-3">
                <span>Launch Experience</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Campus Map Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="relative h-[400px] rounded-[48px] bg-[#F7F3EC] border border-primary/5 overflow-hidden group shadow-2xl"
          >
            <div className="absolute inset-0">
              <img 
                src="https://images.unsplash.com/photo-1524666041070-9d87656c25bb?auto=format&fit=crop&q=80&w=800" 
                className="w-full h-full object-cover opacity-10 mix-blend-multiply group-hover:scale-105 transition-transform duration-[2s]"
                alt="Campus Map"
              />
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-12">
              <div className="w-20 h-20 rounded-full bg-primary/5 flex items-center justify-center mb-8 border border-primary/10 shadow-xl">
                <Map className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-4xl font-serif text-primary mb-4">Interactive Campus Map</h3>
              <p className="text-primary/50 font-light mb-8 max-w-sm">Navigate our 25-acre estate and explore facilities highlights for every age group.</p>
              <button className="px-8 py-4 bg-primary text-white rounded-full font-bold hover:bg-muted transition-all flex items-center space-x-3">
                <span>View Full Map</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
