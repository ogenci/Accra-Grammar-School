import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Mail, Phone, User, GraduationCap } from "lucide-react";
import campusSky from "@/assets/sky-shot.jpg";

export default function FinalCta() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-[#F2F0E9] relative overflow-hidden border-t border-border/50">
      {/* Subtle Texture */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          {/* Left: Persuasive Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <span className="text-sm font-semibold tracking-[0.3em] text-primary uppercase mb-6 block">
              Join Our Legacy
            </span>
            <h2 className="text-4xl md:text-7xl font-serif text-foreground mb-8 leading-[1.05] tracking-tight max-w-xl">
              Invest in a <br />
              <span className="italic text-muted-foreground">Global Future.</span>
            </h2>
            <p className="text-base md:text-lg text-foreground/70 font-light mb-12 max-w-xl leading-relaxed">
              Admissions for the 2025–2026 academic year are now open. Secure your child's place in 
              Ghana's premier international community.
            </p>

            <div className="flex flex-col gap-8">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-primary/5 border border-primary/10 flex items-center justify-center text-accent">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-primary font-medium">98% University Acceptance</h4>
                  <p className="text-primary/40 text-sm">Graduates admitted to Ivy League & Global Top 100.</p>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-primary/5 border border-primary/10 flex items-center justify-center text-accent">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-primary font-medium">Holistic Development</h4>
                  <p className="text-primary/40 text-sm">Nurturing critical thinkers and compassionate leaders.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: High-Conversion Premium Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative">
              {/* Form Card */}
              <div className="relative rounded-[20px] bg-white p-8 md:p-12 shadow-[0_30px_70px_-20px_rgba(1,27,58,0.15)] border border-primary/5">
                <div className="mb-10">
                  <h3 className="text-2xl md:text-3xl font-serif text-primary mb-2">Request Information</h3>
                  <p className="text-primary/60 text-sm">Contact our admissions team to learn more.</p>
                </div>

                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="flex flex-col">
                      <label className="text-[9px] uppercase tracking-[0.25em] font-bold text-primary/50 mb-2.5 ml-1">Parent Name</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Sarah Mensah"
                        className="w-full h-13 bg-primary/[0.03] border border-primary/10 rounded-[12px] px-5 outline-none focus:border-accent focus:bg-white transition-all text-[15px] text-primary font-medium placeholder:text-primary/20"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-[9px] uppercase tracking-[0.25em] font-bold text-primary/50 mb-2.5 ml-1">Student Name</label>
                      <input 
                        type="text" 
                        placeholder="e.g. David Mensah"
                        className="w-full h-13 bg-primary/[0.03] border border-primary/10 rounded-[12px] px-5 outline-none focus:border-accent focus:bg-white transition-all text-[15px] text-primary font-medium placeholder:text-primary/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="flex flex-col">
                      <label className="text-[9px] uppercase tracking-[0.25em] font-bold text-primary/50 mb-2.5 ml-1">Email Address</label>
                      <input 
                        type="email" 
                        placeholder="sarah@example.com"
                        className="w-full h-13 bg-primary/[0.03] border border-primary/10 rounded-[12px] px-5 outline-none focus:border-accent focus:bg-white transition-all text-[15px] text-primary font-medium placeholder:text-primary/20"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-[9px] uppercase tracking-[0.25em] font-bold text-primary/50 mb-2.5 ml-1">Phone Number</label>
                      <input 
                        type="tel" 
                        placeholder="+233 --- --- ---"
                        className="w-full h-13 bg-primary/[0.03] border border-primary/10 rounded-[12px] px-5 outline-none focus:border-accent focus:bg-white transition-all text-[15px] text-primary font-medium placeholder:text-primary/20"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label className="text-[9px] uppercase tracking-[0.25em] font-bold text-primary/50 mb-2.5 ml-1">Message / Interest</label>
                    <textarea 
                      placeholder="Tell us about your child's interests..."
                      className="w-full h-32 bg-primary/[0.03] border border-primary/10 rounded-[12px] px-5 py-4 outline-none focus:border-accent focus:bg-white transition-all text-[15px] text-primary font-medium placeholder:text-primary/20 resize-none"
                    />
                  </div>

                  <button className="w-full group relative mt-4 inline-flex items-center justify-center gap-4 rounded-full bg-primary py-5 text-[14px] font-bold uppercase tracking-[0.2em] text-white transition-all duration-500 overflow-hidden hover:scale-[1.01] active:scale-[0.98] shadow-2xl shadow-primary/20">
                    <span className="relative z-10">Send Enquiry</span>
                    <span className="relative z-10 inline-flex items-center justify-center w-6 h-6 rounded-full bg-accent text-primary transition-transform duration-500 group-hover:rotate-45">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                    <div className="absolute inset-0 bg-primary group-hover:bg-primary/95 transition-colors duration-500" />
                  </button>
                </div>
                
                <div className="mt-10 pt-8 border-t border-primary/5 flex flex-wrap justify-between gap-6">
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-accent" />
                    <a href="tel:+233277000034" className="text-sm font-medium text-primary/60 hover:text-primary transition-colors">+233 (0)27 700 0034</a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-accent" />
                    <a href="mailto:admin@agsedu.org" className="text-sm font-medium text-primary/60 hover:text-primary transition-colors">admin@agsedu.org</a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
