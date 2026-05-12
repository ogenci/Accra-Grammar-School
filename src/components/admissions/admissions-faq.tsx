import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Minus, HelpCircle } from 'lucide-react';
import { Link } from 'wouter';

const faqs = [
  {
    category: "Admissions",
    question: "What are the application deadlines for the 2026 intake?",
    answer: "We operate on a rolling admissions basis, meaning we process applications as they arrive. However, to ensure placement in your preferred grade, we strongly recommend completing your application by March 31st for the September intake."
  },
  {
    category: "Admissions",
    question: "What are the entry requirements for new students?",
    answer: "Entry is based on a holistic review including previous academic transcripts, a confidential teacher recommendation, and our internal age-appropriate assessments. We look for students who demonstrate curiosity, character, and academic potential."
  },
  {
    category: "Global",
    question: "Do you support international admissions and relocations?",
    answer: "Yes, we have a dedicated team for international families. We offer virtual tours, remote assessments, and relocation support to ensure a seamless transition for students moving to Accra from abroad."
  },
  {
    category: "Academics",
    question: "How are student assessments conducted?",
    answer: "Assessments are diagnostic and age-appropriate. For lower primary, this involves interactive observation and play-based evaluation. For secondary students, we conduct computer-based assessments in English and Mathematics."
  },
  {
    category: "Investment",
    question: "Is tuition paid annually or termly?",
    answer: "Families have the flexibility to pay tuition annually (with a 5% discount) or in three termly installments. All fees must be settled before the start of each term to ensure continued access to resources."
  },
  {
    category: "Services",
    question: "What support services are available for students?",
    answer: "We provide comprehensive support through our Wellbeing Department, including dedicated school counselors, learning support specialists for differentiated instruction, and university guidance for our senior students."
  },
  {
    category: "Logistics",
    question: "Do you provide transportation services?",
    answer: "Yes, we operate a fleet of modern, air-conditioned buses covering major residential zones in Accra. Our transportation service is door-to-door and monitored via real-time GPS for maximum safety."
  },
  {
    category: "Life",
    question: "Where can we purchase the school uniforms?",
    answer: "AGS uniforms are exclusively available at our on-campus boutique. Upon enrollment, you will receive a uniform guide and can book a fitting appointment during our onboarding weeks."
  }
];

export default function AdmissionsFAQ() {
  const [searchTerm, setSearchTerm] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filteredFaqs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="faq" className="py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        
        {/* Header & Search */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center mb-6"
          >
            <span className="text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase">Answers & Clarity</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="global-section-title mb-10"
          >
            Frequently Asked <span className="text-muted-foreground italic">Inquiries.</span>
          </motion.h2>

          <div className="relative group">
            <div className="absolute inset-0 bg-primary/5 rounded-full blur-xl group-focus-within:bg-muted/10 transition-colors" />
            <div className="relative flex items-center">
              <Search className="absolute left-6 text-primary/40 w-5 h-5" />
              <input 
                type="text"
                placeholder="Search by topic (e.g. 'Tuition', 'Deadlines', 'Buses')..."
                className="w-full pl-16 pr-6 py-5 rounded-full border border-primary/10 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-muted/20 transition-all text-primary placeholder:text-primary/30"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* FAQ List */}
        <div className="max-w-4xl mx-auto space-y-4">
          {filteredFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`group rounded-[32px] overflow-hidden transition-all duration-500 ${
                  isOpen 
                    ? 'bg-white shadow-[0_20px_50px_-15px_rgba(1,27,58,0.1)] border border-primary/5' 
                    : 'bg-white/40 border border-transparent hover:bg-white/80 hover:border-primary/5'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-8 md:p-10 text-left transition-colors"
                >
                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{faq.category}</span>
                    <span className={`font-serif text-xl md:text-2xl transition-colors ${isOpen ? 'text-primary' : 'text-primary/80 group-hover:text-primary'}`}>
                      {faq.question}
                    </span>
                  </div>
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-all duration-500 ${
                    isOpen ? 'bg-primary text-white rotate-180' : 'bg-primary/5 text-primary'
                  }`}>
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </div>
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-8 md:px-10 pb-10 pt-2 border-t border-primary/5">
                        <p className="global-body">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
          
          {/* Empty State */}
          {filteredFaqs.length === 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 bg-white/20 rounded-[40px] border border-dashed border-primary/10"
            >
              <HelpCircle className="w-12 h-12 text-primary/20 mx-auto mb-4" />
            <p className="text-primary/40 font-light italic">
              We couldn't find an answer for "{searchTerm}". <br/>
              Please try another term or <Link href="/contact" className="text-primary font-medium cursor-pointer hover:underline">contact our team</Link>.
            </p>
            </motion.div>
          )}
        </div>

        {/* Final CTA */}
        <div className="mt-20 text-center">
          <p className="text-primary/40 font-light mb-6">Still have questions? We're here to help.</p>
          <button className="px-10 py-5 bg-primary text-white rounded-full font-bold hover:bg-muted transition-all shadow-xl">
            Book an Admissions Consultation
          </button>
        </div>

      </div>
    </section>
  );
}
