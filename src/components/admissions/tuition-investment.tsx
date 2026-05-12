import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Info, Download, ArrowRight, Plus, Minus, FileText } from 'lucide-react';

const feeTiers = [
  {
    level: "Early Years & Primary",
    grades: "Nursery - Year 6",
    annualFee: "GHS 18,200",
    termlyFee: "GHS 6,400",
    breakdown: [
      { name: "Application Fee (One-time)", amount: "GHS 500" },
      { name: "Enrollment Fee (One-time)", amount: "GHS 2,000" },
      { name: "Technology & Resources", amount: "GHS 800 / year" },
      { name: "Standard Meal Plan", amount: "GHS 1,200 / term" }
    ],
    includes: ["Global Curriculum Core", "Specialist Subject Labs", "After-school Club Entry", "Health & Wellbeing Support"]
  },
  {
    level: "Middle & High School",
    grades: "Year 7 - Year 13",
    annualFee: "GHS 24,800",
    termlyFee: "GHS 8,500",
    breakdown: [
      { name: "Application Fee (One-time)", amount: "GHS 500" },
      { name: "Enrollment Fee (One-time)", amount: "GHS 2,500" },
      { name: "Advanced Tech & Lab Fee", amount: "GHS 1,500 / year" },
      { name: "Standard Meal Plan", amount: "GHS 1,500 / term" },
      { name: "Exam Certification Deposits", amount: "Variable" }
    ],
    includes: ["IGCSE/IB Certification Prep", "University Guidance Counseling", "Leadership Retreats", "Advanced STEM Access"]
  }
];

export default function TuitionInvestment() {
  const [openBreakdown, setOpenBreakdown] = useState<number | null>(null);

  return (
    <section id="tuition" className="py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-end gap-12 mb-20">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <span className="text-xs font-semibold tracking-[0.25em] text-secondary uppercase">Complete Transparency</span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-serif text-primary leading-[1.1] mb-6"
            >
              Investing in an <br/>
              <span className="text-muted-foreground italic">Extraordinary</span> Future.
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-primary/60 font-light leading-relaxed"
            >
              We believe a premium education requires clear, predictable financial planning. No hidden fees, just a straightforward breakdown of your investment.
            </motion.p>
          </div>

          {/* Downloadable Guide Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-[32px] bg-primary text-white max-w-sm w-full relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10">
              <FileText className="w-24 h-24 rotate-12" />
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center border border-white/20 mb-6 group-hover:scale-110 transition-transform">
                <Download className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-2xl font-serif mb-2">Fee Schedule 2026</h3>
              <p className="text-white/60 text-sm font-light mb-8">
                Download our comprehensive 12-page guide including detailed meal plans, transportation zones, and uniform costs.
              </p>
              <button className="w-full py-4 bg-white text-primary rounded-full flex items-center justify-center space-x-3 font-medium hover:bg-muted hover:text-white transition-colors">
                <span>Download PDF Guide</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Pricing Tables */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {feeTiers.map((tier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#F7F3EC]/50 rounded-[40px] p-8 md:p-12 border border-primary/5 relative"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
                <div>
                  <div className="text-xs font-bold text-secondary tracking-[0.2em] uppercase mb-3">{tier.grades}</div>
                  <h3 className="text-3xl font-serif text-primary">{tier.level}</h3>
                </div>
                <div className="text-left md:text-right">
                  <div className="text-4xl md:text-5xl font-serif text-primary">{tier.annualFee}</div>
                  <div className="text-primary/40 text-sm tracking-wider uppercase mt-1">Annual Investment</div>
                </div>
              </div>

              {/* What's Included */}
              <div className="mb-10">
                <div className="text-sm font-semibold text-primary mb-4 uppercase tracking-wider">Core Inclusions</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {tier.includes.map((item, i) => (
                    <div key={i} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-muted-foreground shrink-0" />
                      <span className="text-sm text-primary/70 font-light">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Expandable Fee Breakdown */}
              <div className="border-t border-primary/10 pt-6">
                <button 
                  onClick={() => setOpenBreakdown(openBreakdown === index ? null : index)}
                  className="w-full flex items-center justify-between text-left group"
                >
                  <span className="font-serif text-xl text-primary group-hover:text-muted-foreground transition-colors">View Detailed Breakdown</span>
                  <div className="w-10 h-10 rounded-full bg-white border border-primary/10 flex items-center justify-center group-hover:bg-muted group-hover:border-muted transition-colors">
                    {openBreakdown === index ? (
                      <Minus className="w-5 h-5 text-primary group-hover:text-white" />
                    ) : (
                      <Plus className="w-5 h-5 text-primary group-hover:text-white" />
                    )}
                  </div>
                </button>
                
                <AnimatePresence>
                  {openBreakdown === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-6 space-y-3">
                        {tier.breakdown.map((item, i) => (
                          <div key={i} className="flex justify-between items-center py-2 border-b border-primary/5 last:border-0">
                            <span className="text-sm text-primary/60 font-light">{item.name}</span>
                            <span className="text-sm font-medium text-primary">{item.amount}</span>
                          </div>
                        ))}
                        <div className="mt-6 p-4 rounded-2xl bg-white border border-primary/5 flex justify-between items-center">
                          <span className="text-sm text-primary font-medium">Flexible Termly Payment</span>
                          <span className="text-lg font-serif text-secondary">{tier.termlyFee}</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Scholarships & Financial Aid */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[40px] bg-primary p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10"
        >
          {/* Decorative background curve */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary/20 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          
          <div className="flex items-start gap-6 relative z-10">
            <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center border border-white/20 shrink-0">
              <Info className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-serif text-3xl text-white mb-3">Scholarships & Financial Aid</h3>
              <p className="text-white/70 font-light max-w-2xl leading-relaxed">
                We are committed to ensuring that exceptional students have access to an AGS education, regardless of financial background. Discover our merit-based scholarships and need-based bursary programs.
              </p>
            </div>
          </div>
          
          <button className="relative z-10 shrink-0 px-8 py-4 bg-transparent border border-white/30 text-white rounded-full hover:bg-white hover:text-primary transition-colors font-medium whitespace-nowrap">
            Explore Financial Aid
          </button>
        </motion.div>

      </div>
    </section>
  );
}
