import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, ArrowUpRight, Send, Users, ChevronDown } from "lucide-react";
import principalImg from "@/assets/principal-alfred.png";
import bursarImg from "@/assets/bursar.jpg";

export default function ContactContent() {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
    }, 1500);
  };
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left Column: Redesigned Premium Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col"
          >
            <div className="bg-white rounded-[48px] p-8 md:p-16 shadow-[0_32px_64px_-16px_rgba(1,27,58,0.08)] border border-primary/5">
              <h2 className="text-3xl font-serif text-primary mb-10">Send a Message</h2>
              
              {/* Success Message State */}
              {formStatus === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center"
                >
                  <div className="w-24 h-24 rounded-full bg-accent/10 text-accent flex items-center justify-center mx-auto mb-8 border border-accent/20">
                    <Send className="w-10 h-10" />
                  </div>
                  <h3 className="text-3xl font-serif text-primary mb-4">Inquiry Received</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-sm mx-auto">
                    Thank you for reaching out. A member of our team will contact you within one business day.
                  </p>
                  <button 
                    onClick={() => setFormStatus('idle')}
                    className="px-8 py-3 rounded-full border border-primary/10 text-primary font-bold uppercase tracking-widest text-xs hover:bg-primary hover:text-white transition-all"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form className="space-y-8" onSubmit={handleSubmit}>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label htmlFor="firstName" className="text-[10px] font-bold text-primary/40 uppercase tracking-[0.2em] ml-1">First Name</label>
                      <input 
                        type="text" 
                        id="firstName" 
                        required
                        className="w-full bg-[#F7F3EC]/50 border border-transparent rounded-2xl py-4 px-6 focus:outline-none focus:border-accent focus:bg-white transition-all text-primary placeholder:text-primary/20"
                        placeholder="e.g. John"
                      />
                    </div>
                    <div className="space-y-3">
                      <label htmlFor="lastName" className="text-[10px] font-bold text-primary/40 uppercase tracking-[0.2em] ml-1">Last Name</label>
                      <input 
                        type="text" 
                        id="lastName" 
                        required
                        className="w-full bg-[#F7F3EC]/50 border border-transparent rounded-2xl py-4 px-6 focus:outline-none focus:border-accent focus:bg-white transition-all text-primary placeholder:text-primary/20"
                        placeholder="e.g. Smith"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label htmlFor="email" className="text-[10px] font-bold text-primary/40 uppercase tracking-[0.2em] ml-1">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      required
                      className="w-full bg-[#F7F3EC]/50 border border-transparent rounded-2xl py-4 px-6 focus:outline-none focus:border-accent focus:bg-white transition-all text-primary placeholder:text-primary/20"
                      placeholder="john.smith@example.com"
                    />
                  </div>

                  <div className="space-y-3">
                    <label htmlFor="inquiryType" className="text-[10px] font-bold text-primary/40 uppercase tracking-[0.2em] ml-1">Inquiry Type</label>
                    <div className="relative">
                      <select 
                        id="inquiryType" 
                        className="w-full bg-[#F7F3EC]/50 border border-transparent rounded-2xl py-4 px-6 focus:outline-none focus:border-accent focus:bg-white transition-all text-primary appearance-none cursor-pointer"
                      >
                        <option value="admissions">Admissions Inquiry</option>
                        <option value="general">General Support</option>
                        <option value="careers">Career Opportunities</option>
                        <option value="alumni">Alumni Network</option>
                      </select>
                      <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/30 pointer-events-none" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label htmlFor="message" className="text-[10px] font-bold text-primary/40 uppercase tracking-[0.2em] ml-1">Your Message</label>
                    <textarea 
                      id="message" 
                      rows={5}
                      required
                      className="w-full bg-[#F7F3EC]/50 border border-transparent rounded-3xl py-5 px-6 focus:outline-none focus:border-accent focus:bg-white transition-all text-primary resize-none placeholder:text-primary/20"
                      placeholder="How can we assist you today?"
                    />
                  </div>

                  <div className="pt-4">
                    <button 
                      type="submit"
                      disabled={formStatus === 'submitting'}
                      className="group relative inline-flex items-center justify-center gap-4 w-full bg-primary text-white rounded-full py-5 text-xs font-bold uppercase tracking-[0.25em] overflow-hidden hover:bg-accent hover:text-primary transition-all duration-500 shadow-xl shadow-primary/10 disabled:opacity-50"
                    >
                      <span className="relative z-10">{formStatus === 'submitting' ? 'Processing...' : 'Submit Inquiry'}</span>
                      <ArrowUpRight className={`w-4 h-4 relative z-10 transition-transform duration-500 ${formStatus === 'submitting' ? 'animate-pulse' : 'group-hover:translate-x-1 group-hover:-translate-y-1'}`} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>

          {/* Right Column: Contact Info & Office Hours */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col lg:pl-12"
          >
            <div className="space-y-12">
              <div>
                <h3 className="text-sm font-bold text-accent uppercase tracking-[0.3em] mb-8">Contact Channels</h3>
                <div className="space-y-10">
                  {/* Location */}
                  <div className="flex gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-primary shadow-xl shadow-primary/5 border border-primary/5 shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold text-primary uppercase tracking-widest mb-2">Campus Location</h4>
                      <p className="text-muted-foreground leading-relaxed text-[15px]">
                        RV7J+Q9P, Oyibi Campus<br />
                        Accra, Ghana
                      </p>
                      <a href="#" className="inline-flex items-center gap-1.5 mt-3 text-xs font-bold text-primary hover:text-accent transition-colors">
                        View Location Map <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-primary shadow-xl shadow-primary/5 border border-primary/5 shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold text-primary uppercase tracking-widest mb-2">Voice Support</h4>
                      <p className="text-muted-foreground leading-relaxed text-[15px]">
                        Admissions: +233 (0)27 700 0034<br />
                        Administration: +233 (0)30 200 0000
                      </p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-primary shadow-xl shadow-primary/5 border border-primary/5 shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold text-primary uppercase tracking-widest mb-2">Digital Inquiries</h4>
                      <p className="text-muted-foreground leading-relaxed text-[15px]">
                        admissions@agsedu.org<br />
                        admin@agsedu.org
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Office Hours */}
              <div className="p-10 rounded-[40px] bg-primary text-white shadow-2xl shadow-primary/20">
                <h4 className="text-[11px] font-bold uppercase tracking-[0.3em] mb-8 text-accent">Office Hours</h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-white/10 pb-4">
                    <span className="text-white/60 text-sm font-light">Monday - Friday</span>
                    <span className="font-serif text-lg">08:00 - 16:00</span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-white/60 text-sm font-light">Weekend</span>
                    <span className="text-accent text-[11px] font-bold uppercase tracking-widest">By Appointment Only</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Contact Directory Section */}
        <div className="mt-24 md:mt-32">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="global-section-title text-center mb-16"
          >
            Contact Directory
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Administration */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white p-8 rounded-[32px] border border-primary/5 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center text-primary mb-6">
                <Users className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-serif text-primary mb-6">Administration</h4>
              <div className="space-y-4">
                <a href="tel:+233277000034" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <Phone className="w-4 h-4 text-accent" /> +233 (0)27 700 0034
                </a>
                <a href="mailto:admin@agsedu.org" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <Mail className="w-4 h-4 text-accent" /> admin@agsedu.org
                </a>
              </div>
            </motion.div>

            {/* Principal */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-8 rounded-[32px] border border-primary/5 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col">
                <div className="w-16 h-16 rounded-2xl overflow-hidden mb-6 border border-primary/5">
                  <img src={principalImg} alt="Principal" className="w-full h-full object-cover" />
                </div>
                <h4 className="text-xl font-serif text-primary mb-1">Principal</h4>
                <p className="text-accent text-[10px] font-bold uppercase tracking-widest mb-6">Ms. Alfred Asare</p>
                <div className="space-y-4">
                  <a href="tel:+233243251676" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                    <Phone className="w-4 h-4 text-accent" /> +233 (0)24 325 1676
                  </a>
                  <a href="mailto:alfred.asare@agsedu.org" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                    <Mail className="w-4 h-4 text-accent" /> alfred.asare@agsedu.org
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Bursar */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-white p-8 rounded-[32px] border border-primary/5 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col">
                <div className="w-16 h-16 rounded-2xl overflow-hidden mb-6 border border-primary/5">
                  <img src={bursarImg} alt="Bursar" className="w-full h-full object-cover" />
                </div>
                <h4 className="text-xl font-serif text-primary mb-1">Bursar</h4>
                <p className="text-accent text-[10px] font-bold uppercase tracking-widest mb-6">Mr. Maxwell Obuobi</p>
                <div className="space-y-4">
                  <a href="tel:+233246261334" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                    <Phone className="w-4 h-4 text-accent" /> +233 (0)24 626 1334
                  </a>
                  <a href="mailto:obuobi@agsedu.org" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                    <Mail className="w-4 h-4 text-accent" /> obuobi@agsedu.org
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-24 md:mt-32">
          <div className="rounded-[40px] overflow-hidden border border-primary/10 shadow-2xl h-[450px] relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.0!2d-0.08!3d5.78!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1020610000000000%3A0x0!2zRVY3SitROWQsIE95aWJp!5e0!3m2!1sen!2sgh!4v1700000000000!5m2!1sen!2sgh" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="AGS Oyibi Campus"
              className="grayscale contrast-[1.1] brightness-[0.95]"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
