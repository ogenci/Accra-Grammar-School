import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Download, MessageSquare, ArrowRight, FileText } from 'lucide-react';

export default function LeadCapture() {
  const [showExitModal, setShowExitModal] = useState(false);
  const [hasShownModal, setHasShownModal] = useState(false);

  useEffect(() => {
    // Exit intent logic
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShownModal) {
        setShowExitModal(true);
        setHasShownModal(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [hasShownModal]);

  return (
    <>
      {/* 2. Exit-Intent Modal */}
      <AnimatePresence>
        {showExitModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 md:p-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-primary/90 backdrop-blur-md"
              onClick={() => setShowExitModal(false)}
            />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-4xl bg-white rounded-[48px] overflow-hidden shadow-2xl flex flex-col md:flex-row"
            >
              {/* Close Button */}
              <button 
                onClick={() => setShowExitModal(false)}
                className="absolute top-6 right-6 z-10 w-10 h-10 bg-black/5 hover:bg-black/10 rounded-full flex items-center justify-center text-primary transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Side: Visual/Context (Navy for Contrast) */}
              <div className="w-full md:w-5/12 bg-primary p-12 text-white flex flex-col justify-center relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <FileText className="w-40 h-40 rotate-12" />
                </div>
                <div className="relative z-10">
                  <span className="inline-block px-3 py-1 rounded-full bg-accent text-primary text-[10px] font-bold uppercase tracking-widest mb-6">Free Resource</span>
                  <h3 className="text-4xl font-serif leading-tight mb-6 text-white">Before you <span className="italic text-accent">go...</span></h3>
                  <p className="text-white/80 font-light mb-8">
                    Download our 2026 Digital Prospectus & "Choosing the Right School" Guide for parents.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-sm text-white/90">
                      <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center">
                        <ArrowRight className="w-3 h-3 text-accent" />
                      </div>
                      <span>Full Fee Structure Included</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-white/90">
                      <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center">
                        <ArrowRight className="w-3 h-3 text-accent" />
                      </div>
                      <span>Scholarship Guidelines</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side: Form */}
              <div className="w-full md:w-7/12 p-12 md:p-16 flex flex-col justify-center bg-white">
                <h4 className="text-3xl font-serif text-primary mb-2">Get the AGS Advantage</h4>
                <p className="text-muted-foreground font-light mb-10">Enter your details to receive the guide instantly.</p>
                
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setShowExitModal(false); }}>
                  <div className="relative group">
                    <input 
                      type="text" 
                      placeholder="Parent's Full Name"
                      className="w-full px-6 py-4 rounded-full bg-[#F7F3EC] border border-transparent focus:border-accent/30 focus:bg-white transition-all outline-none text-primary placeholder:text-primary/30"
                      required
                    />
                  </div>
                  <div className="relative group">
                    <Mail className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-primary/20 group-focus-within:text-accent transition-colors" />
                    <input 
                      type="email" 
                      placeholder="Email Address"
                      className="w-full px-6 py-4 rounded-full bg-[#F7F3EC] border border-transparent focus:border-accent/30 focus:bg-white transition-all outline-none text-primary placeholder:text-primary/30"
                      required
                    />
                  </div>
                  <div className="pt-4">
                    <button className="w-full py-5 bg-primary text-white rounded-full font-bold flex items-center justify-center space-x-3 hover:bg-accent hover:text-primary transition-all shadow-xl shadow-primary/10">
                      <Download className="w-5 h-5" />
                      <span>Download My Guide</span>
                    </button>
                  </div>
                </form>
                
                <p className="mt-8 text-center text-[10px] text-primary/40 uppercase tracking-widest font-medium">
                  Privacy First: Your information is safe with us.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
