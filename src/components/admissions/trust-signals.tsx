import React from 'react';
import { motion } from 'framer-motion';

const accreditations = [
  { name: "Cambridge International", icon: "CIE" },
  { name: "International Baccalaureate", icon: "IB" },
  { name: "Council of International Schools", icon: "CIS" },
  { name: "British International Schools", icon: "COBIS" },
  { name: "NE Association of Schools", icon: "NEASC" },
  { name: "Association of Int. Schools", icon: "AISA" }
];

export default function TrustSignals() {
  return (
    <section className="py-8 bg-primary border-y border-white/5 overflow-hidden shadow-[inset_0_4px_20px_rgba(0,0,0,0.1)]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
          
          <div className="flex-shrink-0 flex items-center">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/30 whitespace-nowrap">Global Standards</span>
          </div>
          
          {/* Enhanced Ticker */}
          <div className="relative flex-1 overflow-hidden">
            {/* Fade effect for seamless transition */}
            <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-primary to-transparent z-10" />
            <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-primary to-transparent z-10" />
            
            <div className="flex items-center overflow-hidden h-10">
              <motion.div 
                animate={{ x: [0, -1200] }}
                transition={{ repeat: Infinity, duration: 35, ease: "linear" }}
                className="flex items-center space-x-12 whitespace-nowrap pl-12"
              >
                {[...accreditations, ...accreditations, ...accreditations].map((accreditation, index) => (
                  <div key={index} className="flex items-center space-x-4 group cursor-default">
                    {/* Minimalist Circular Badge */}
                    <div className="w-8 h-8 rounded-full border border-white/5 bg-white/[0.03] flex items-center justify-center font-serif text-[10px] text-muted-foreground/60 transition-all duration-500 group-hover:border-muted/30 group-hover:text-muted-foreground group-hover:bg-white/5">
                      {accreditation.icon}
                    </div>
                    {/* Sophisticated Small-caps Text */}
                    <span className="text-[11px] font-medium uppercase tracking-[0.15em] text-white/40 transition-colors duration-500 group-hover:text-white/80">
                      {accreditation.name}
                    </span>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
