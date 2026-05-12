import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, Quote } from "lucide-react";

const videos = [
  {
    id: "v1",
    title: "Why we chose this school",
    theme: "Safety & Belonging",
    name: "The Osei Family",
    role: "Parents of Year 4 & Year 7 Students",
    thumbnail: "https://images.unsplash.com/photo-1543269664-76bc3997d9ea?auto=format&fit=crop&q=80&w=800",
    quote: "From the moment we stepped on campus, the warmth and immediate sense of security told us this was the right place for our children."
  },
  {
    id: "v2",
    title: "How my child transformed",
    theme: "Confidence Growth",
    name: "Mr. David Mensah",
    role: "Head of Middle School",
    thumbnail: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=800",
    quote: "We don't just teach subjects; we unlock potential. Seeing a quiet student stand up and lead a debate is why we do what we do."
  },
  {
    id: "v3",
    title: "A day in the life",
    theme: "Academic Excellence",
    name: "Amma K.",
    role: "Year 11 Student",
    thumbnail: "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&q=80&w=800",
    quote: "The labs here are incredible. You’re not just reading about science; you’re actually doing it. The teachers treat you like a future innovator."
  },
  {
    id: "v4",
    title: "My journey to the Ivy League",
    theme: "Individual Attention",
    name: "Kwame A.",
    role: "Alumnus (Harvard University)",
    thumbnail: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800",
    quote: "The university guidance team knew exactly what Harvard was looking for. Their personalized strategy made all the difference."
  }
];

export default function AdmissionsTestimonials() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const selectedVideo = videos.find(v => v.id === activeVideo);

  return (
    <section className="py-32 bg-card overflow-hidden">
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <span className="text-xs font-semibold tracking-[0.25em] text-secondary uppercase">Community Voices</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-primary leading-[1.1]"
          >
            Real Stories of <br />
            <span className="text-muted-foreground italic">Transformation.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-primary/60 mt-6 font-light"
          >
            Hear directly from our parents, students, alumni, and faculty about the impact of the AGS experience.
          </motion.p>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {videos.map((video, i) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className={`group relative rounded-3xl overflow-hidden cursor-pointer ${
                i === 0 || i === 3 ? 'md:col-span-2 lg:col-span-2 aspect-video' : 'aspect-[4/5] lg:aspect-square'
              }`}
              onClick={() => setActiveVideo(video.id)}
            >
              {/* Thumbnail */}
              <img 
                src={video.thumbnail} 
                alt={video.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              
              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform duration-300">
                  <Play className="w-6 h-6 text-white ml-1" fill="white" />
                </div>
              </div>

              {/* Content Overlay */}
              <div className="absolute bottom-0 left-0 w-full p-8 text-white">
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-secondary/80 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider mb-3">
                  {video.theme}
                </div>
                <h3 className="font-serif text-2xl mb-1">{video.title}</h3>
                <p className="text-white/70 text-sm font-light">{video.name} • {video.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Video Modal Placeholder */}
      <AnimatePresence>
        {activeVideo && selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/95 backdrop-blur-sm"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-background w-full max-w-5xl rounded-[32px] overflow-hidden shadow-2xl relative flex flex-col md:flex-row"
            >
              <button 
                onClick={() => setActiveVideo(null)}
                className="absolute top-6 right-6 z-10 w-10 h-10 bg-black/20 hover:bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Fake Video Player Area */}
              <div className="w-full md:w-2/3 bg-black aspect-video relative flex items-center justify-center group cursor-pointer">
                <img src={selectedVideo.thumbnail} className="absolute inset-0 w-full h-full object-cover opacity-60" alt="Video frame" />
                <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center z-10 group-hover:scale-110 transition-transform shadow-[0_0_30px_rgba(47,122,47,0.5)]">
                  <Play className="w-8 h-8 text-white ml-1" fill="white" />
                </div>
                {/* Fake progress bar */}
                <div className="absolute bottom-0 left-0 w-full h-1.5 bg-white/20">
                  <div className="h-full w-1/3 bg-secondary"></div>
                </div>
              </div>

              {/* Quote & Info Area */}
              <div className="w-full md:w-1/3 p-10 flex flex-col justify-center bg-card">
                <Quote className="w-10 h-10 text-muted-foreground/30 mb-6" />
                <p className="text-xl font-serif text-primary leading-relaxed mb-8">
                  "{selectedVideo.quote}"
                </p>
                <div>
                  <div className="font-bold text-primary">{selectedVideo.name}</div>
                  <div className="text-sm text-muted-foreground">{selectedVideo.role}</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
