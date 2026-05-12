import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Calendar, Globe, Languages } from 'lucide-react';

const team = [
  {
    name: "Mrs. Sarah Mensah",
    role: "Director of Admissions",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    bio: "With over 15 years in international education, Sarah is dedicated to helping families find their perfect fit at AGS.",
    languages: ["English", "French", "Twi"]
  },
  {
    name: "Mr. David Kwesi",
    role: "Admissions Coordinator",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400",
    bio: "David specializes in international enrollments and relocation support for families moving to Accra.",
    languages: ["English", "Spanish", "Ga"]
  }
];

export default function AdmissionsContact() {
  return (
    <section id="contact-admissions" className="py-32 bg-[#F7F3EC]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <span className="text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase">Human Connection</span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-6xl font-serif text-primary mb-6"
            >
              Meet Your <span className="text-muted-foreground italic">Admissions</span> Team.
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-primary/70 font-light leading-relaxed mb-12 max-w-xl"
            >
              We’re here to guide your family through every step. Whether you have questions about our curriculum or need help with the application, our team is ready to assist.
            </motion.p>

            <div className="space-y-8">
              {team.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col sm:flex-row items-start sm:items-center space-y-6 sm:space-y-0 sm:space-x-8 p-8 rounded-[32px] bg-white border border-white/60 shadow-[0_10px_40px_-15px_rgba(1,27,58,0.04)] group hover:shadow-[0_20px_50px_-15px_rgba(1,27,58,0.08)] transition-all"
                >
                  <div className="relative shrink-0">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-24 h-24 rounded-full object-cover border-4 border-[#F7F3EC] group-hover:border-muted/30 transition-colors"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-3">
                      <div>
                        <h3 className="text-2xl font-serif text-primary">{member.name}</h3>
                        <div className="text-muted-foreground text-xs font-bold uppercase tracking-wider mt-1">{member.role}</div>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-primary/50 font-medium">
                        <Languages className="w-4 h-4" />
                        <span>{member.languages.join(", ")}</span>
                      </div>
                    </div>
                    <p className="text-sm text-primary/60 font-light leading-relaxed">{member.bio}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-5 bg-primary rounded-[40px] p-10 md:p-12 text-white relative overflow-hidden shadow-2xl"
          >
            {/* Decorative background element */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-muted/10 rounded-full blur-[80px] -mr-40 -mt-40 pointer-events-none" />
            
            <h3 className="text-3xl font-serif mb-10 relative z-10">Get in Touch Directly</h3>
            
            <div className="space-y-8 relative z-10">
              <div className="flex items-center space-x-6 group">
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 group-hover:bg-muted group-hover:border-muted transition-colors duration-300">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-xs text-white/50 tracking-wider uppercase mb-1">Email Us</div>
                  <div className="text-lg font-medium text-white/90">admissions@ags.edu.gh</div>
                </div>
              </div>

              <div className="flex items-center space-x-6 group">
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 group-hover:bg-muted group-hover:border-muted transition-colors duration-300">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-xs text-white/50 tracking-wider uppercase mb-1">Call Admissions</div>
                  <div className="text-lg font-medium text-white/90">+233 (0) 50 123 4567</div>
                </div>
              </div>

              <div className="flex items-center space-x-6 group cursor-pointer">
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 group-hover:bg-muted group-hover:border-muted transition-colors duration-300">
                  <Calendar className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-xs text-white/50 tracking-wider uppercase mb-1">Book a Consultation</div>
                  <div className="text-lg font-medium text-white/90 group-hover:text-muted-foreground transition-colors">calendly.com/ags-admissions</div>
                </div>
              </div>

              <div className="flex items-center space-x-6 group">
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 group-hover:bg-muted group-hover:border-muted transition-colors duration-300">
                  <Globe className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-xs text-white/50 tracking-wider uppercase mb-1">WhatsApp Inquiry</div>
                  <div className="text-lg font-medium text-white/90">+233 (0) 24 123 4567</div>
                </div>
              </div>
            </div>

            <button className="w-full mt-12 py-5 bg-white text-primary rounded-full font-bold hover:bg-muted hover:text-white transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)]">
              Send a Direct Message
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
