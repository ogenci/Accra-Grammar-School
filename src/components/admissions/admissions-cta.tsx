import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, FileText, Phone, MessageCircle, ArrowRight, UserPlus } from 'lucide-react';

export default function AdmissionsCTA() {
  return (
    <section className="py-40 bg-primary relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-muted/10 rounded-full blur-[100px] pointer-events-none" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <span className="text-xs font-semibold tracking-[0.3em] text-muted-foreground uppercase">Your Journey Begins Here</span>
        </motion.div>

        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-tight mb-12 tracking-tight"
        >
          We look forward to <br />
          <span className="text-muted-foreground italic font-light">welcoming your family.</span>
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-xl md:text-2xl text-white/60 font-light max-w-2xl mx-auto mb-20 leading-relaxed"
        >
          Whether you're ready to apply or simply wish to learn more, our admissions team is here to provide a seamless, personalized experience.
        </motion.p>

        {/* Primary Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
          
          {/* Start Application */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-10 rounded-[40px] bg-secondary text-white flex flex-col items-center text-center group cursor-pointer hover:shadow-[0_20px_50px_-15px_rgba(47,122,47,0.4)] transition-all"
          >
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <UserPlus className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-serif mb-4">Start Application</h3>
            <p className="text-white/70 text-sm font-light mb-8">Begin your child's enrollment journey through our secure online portal.</p>
            <div className="mt-auto flex items-center gap-2 font-bold tracking-widest uppercase text-xs">
              Apply Now <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>

          {/* Schedule Visit */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-10 rounded-[40px] bg-white text-primary flex flex-col items-center text-center group cursor-pointer hover:shadow-[0_20px_50px_-15px_rgba(255,255,255,0.2)] transition-all"
          >
            <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Calendar className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-serif mb-4">Schedule a Visit</h3>
            <p className="text-primary/50 text-sm font-light mb-8">Experience our campus firsthand with a personalized tour led by our team.</p>
            <div className="mt-auto flex items-center gap-2 font-bold tracking-widest uppercase text-xs text-primary">
              Book a Tour <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>

          {/* Download Prospectus */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-10 rounded-[40px] bg-white/5 border border-white/10 text-white flex flex-col items-center text-center group cursor-pointer hover:bg-white/10 transition-all"
          >
            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <FileText className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-serif mb-4">Digital Prospectus</h3>
            <p className="text-white/50 text-sm font-light mb-8">Receive a comprehensive guide to our curriculum, facilities, and culture.</p>
            <div className="mt-auto flex items-center gap-2 font-bold tracking-widest uppercase text-xs text-muted-foreground">
              Download PDF <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>
        </div>

        {/* Secondary Direct Contact Options */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-col md:flex-row items-center justify-center gap-8 text-white/60"
        >
          <div className="flex items-center gap-3 hover:text-white transition-colors cursor-pointer group">
            <Phone className="w-5 h-5 text-muted-foreground group-hover:scale-110 transition-transform" />
            <span className="text-lg font-light">Speak to Admissions: +233 (0) 50 123 4567</span>
          </div>
          <div className="hidden md:block w-px h-6 bg-white/10" />
          <div className="flex items-center gap-3 hover:text-white transition-colors cursor-pointer group">
            <MessageCircle className="w-5 h-5 text-secondary group-hover:scale-110 transition-transform" />
            <span className="text-lg font-light">WhatsApp Inquiry: +233 (0) 24 123 4567</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
