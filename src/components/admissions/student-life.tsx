import React from 'react';
import { motion } from 'framer-motion';

const lifeItems = [
  {
    title: "Global Community",
    category: "Diversity",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800",
    size: "large"
  },
  {
    title: "Athletic Spirit",
    category: "Sports",
    image: "https://images.unsplash.com/photo-1526232759583-26f1b96f73c0?auto=format&fit=crop&q=80&w=800",
    size: "small"
  },
  {
    title: "Creative Expression",
    category: "Arts",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800",
    size: "small"
  },
  {
    title: "Future Leaders",
    category: "Leadership",
    image: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&q=80&w=800",
    size: "medium"
  },
  {
    title: "Holistic Health",
    category: "Wellbeing",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800",
    size: "small"
  },
  {
    title: "Vibrant Hub",
    category: "Clubs",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=800",
    size: "medium"
  },
  {
    title: "Annual Traditions",
    category: "Events",
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=800",
    size: "small"
  },
  {
    title: "Local Impact",
    category: "Community",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800",
    size: "small"
  }
];

export default function StudentLifeCulture() {
  return (
    <section id="life" className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <span className="text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase">Student Life</span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-serif text-primary leading-[1.1] mb-6"
            >
              A <span className="text-muted-foreground italic">Culture</span> of <br/>
              Belonging.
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
              Will my child belong here? Our vibrant student life answers with a resounding yes through photo-driven stories of connection and growth.
            </p>
          </motion.div>
        </div>

        {/* Photo-driven storytelling grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 auto-rows-[240px]">
          {lifeItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative overflow-hidden rounded-[40px] group shadow-xl ${
                item.size === 'large' ? 'md:col-span-2 md:row-span-2' : 
                item.size === 'medium' ? 'md:col-span-2' : ''
              }`}
            >
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="overflow-hidden">
                  <motion.div
                    initial={{ y: "100%" }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                  >
                    <span className="inline-block px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-3">
                      {item.category}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-serif text-white">{item.title}</h3>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="mt-20 flex justify-center">
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="px-10 py-5 bg-primary text-white rounded-full font-bold hover:bg-muted transition-all flex items-center space-x-3 shadow-2xl"
          >
            <span>Explore Full Student Life</span>
          </motion.button>
        </div>

      </div>
    </section>
  );
}
