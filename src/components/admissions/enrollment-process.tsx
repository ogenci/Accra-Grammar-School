import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, ArrowRight, ChevronDown } from 'lucide-react';

const timelineSteps = [
  {
    title: "Inquiry",
    timeline: "Immediate",
    description: "Start by filling out our brief online inquiry form. Our admissions team will instantly send you our digital prospectus, fee schedules, and a personalized guide to the AGS experience.",
    actionText: "Submit Inquiry",
    faqs: [
      { q: "Is there an inquiry fee?", a: "No, submitting an inquiry is completely free and non-binding." },
      { q: "How long does it take to get the prospectus?", a: "You will receive a digital copy via email within minutes of submitting your inquiry." }
    ]
  },
  {
    title: "Campus Visit",
    timeline: "Within 7 Days",
    description: "Experience the AGS environment firsthand. You'll receive a personalized tour of our state-of-the-art facilities, meet academic coordinators, and see our classrooms in action.",
    actionText: "Book a Tour",
    faqs: [
      { q: "Can my child join the tour?", a: "Absolutely. We highly encourage prospective students to attend the campus tour to get a feel for the environment." },
      { q: "Do you offer virtual tours?", a: "Yes, for international families, we offer comprehensive live virtual tours via Zoom." }
    ]
  },
  {
    title: "Application Submission",
    timeline: "Rolling Basis",
    description: "Complete our comprehensive online application. You'll need to upload previous academic transcripts, a copy of the student's passport/birth certificate, and immunization records.",
    actionText: "Start Application",
    faqs: [
      { q: "Is there an application fee?", a: "Yes, a non-refundable application fee of GHS 500 is required upon submission." },
      { q: "What if transcripts are in another language?", a: "They must be officially translated into English and notarized before submission." }
    ]
  },
  {
    title: "Assessment",
    timeline: "14-21 Days Post-Application",
    description: "Students undergo age-appropriate evaluations in English and Mathematics. These are not pass/fail exams, but rather diagnostic tools to ensure we can fully support your child's academic growth.",
    faqs: [
      { q: "How long is the assessment?", a: "Assessments typically take 60-90 minutes depending on the grade level." },
      { q: "How should my child prepare?", a: "No specific preparation is needed. We want to see their natural current abilities." }
    ]
  },
  {
    title: "Interview",
    timeline: "Within 1 Week of Assessment",
    description: "A meeting between the family and our leadership team. This is a conversational session to discuss your child's interests, family values, and to ensure alignment with the school's ethos.",
    faqs: [
      { q: "Do both parents need to attend?", a: "While we prefer meeting both parents, we understand scheduling conflicts and can accommodate one parent." },
      { q: "What will be asked?", a: "We discuss your educational philosophy, your child's strengths, and areas where they might need support." }
    ]
  },
  {
    title: "Enrollment Offer",
    timeline: "3-5 Days Post-Interview",
    description: "Successful candidates receive a formal offer letter. To secure the placement, an enrollment fee and the first term's tuition must be paid within the stipulated timeframe.",
    faqs: [
      { q: "How long do I have to accept?", a: "Families typically have 14 days to formally accept the offer and secure the seat." },
      { q: "Is financial aid mentioned here?", a: "Yes, if applied for and granted, bursary details will be included in the offer letter." }
    ]
  },
  {
    title: "Welcome & Onboarding",
    timeline: "Pre-Term",
    description: "Welcome to the AGS family! We provide comprehensive onboarding, including uniform fittings, parent portal access, and a Welcome Day event to meet teachers and new friends.",
    faqs: [
      { q: "When do we get class schedules?", a: "Schedules and teacher assignments are released two weeks before the term begins." },
      { q: "Is there a buddy system?", a: "Yes, all new students are paired with a peer buddy to help them navigate their first few weeks." }
    ]
  }
];

export default function EnrollmentProcess() {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section id="process" className="py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        
        {/* Header Section */}
        <div className="max-w-4xl mx-auto text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center mb-6"
          >
            <span className="text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase">Clear & Transparent</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-primary leading-tight mb-8"
          >
            A Personalized <span className="text-accent italic">Admissions</span> Journey
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-primary/60 font-light max-w-2xl mx-auto"
          >
            Explore our step-by-step process designed to ensure a seamless transition for your family.
          </motion.p>
        </div>

        {/* Grid of 4 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {timelineSteps.map((step, index) => {
            const isOpen = activeStep === index;

            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="relative flex flex-col transition-all duration-500 h-full group"
              >
                <div 
                  className={`rounded-[32px] overflow-hidden transition-all duration-700 cursor-pointer border h-full ${
                    isOpen 
                      ? 'bg-primary border-primary shadow-2xl' 
                      : 'bg-white border-transparent hover:border-primary/10 shadow-sm hover:shadow-lg'
                  }`}
                  onClick={() => {
                    setActiveStep(isOpen ? null : index);
                    setOpenFaq(null);
                  }}
                >
                  <div className="p-8">
                    {/* Step Number & Header */}
                    <div className="flex items-center justify-between mb-6">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-serif text-lg transition-all duration-500 ${
                        isOpen ? 'bg-white text-primary' : 'bg-[#F7F3EC] text-primary/40'
                      }`}>
                        {index + 1}
                      </div>
                      <span className={`text-[9px] font-bold uppercase tracking-widest ${isOpen ? 'text-white/60' : 'text-primary/50'}`}>
                        {step.timeline}
                      </span>
                    </div>

                    <h3 className={`text-xl md:text-2xl font-serif mb-4 transition-colors duration-500 ${isOpen ? 'text-white' : 'text-primary'}`}>
                      {step.title}
                    </h3>

                      <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest text-primary/60 mt-auto transition-all duration-300">
                        <span>Click to View</span>
                        <ChevronDown className="w-3 h-3" />
                      </div>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.4 }}
                        >
                          <p className="text-white/80 text-sm font-light leading-relaxed mb-8 pt-4 border-t border-white/10">
                            {step.description}
                          </p>

                          {/* Minimal FAQs */}
                          <div className="space-y-3 mb-8">
                            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/30 block mb-2">Common Questions</span>
                            {step.faqs.map((faq, fIndex) => (
                              <div key={fIndex} className="p-4 rounded-xl bg-white/5 border border-white/5">
                                <p className="text-white/90 text-[13px] font-medium mb-1">{faq.q}</p>
                                <p className="text-white/50 text-[12px] font-light leading-relaxed">{faq.a}</p>
                              </div>
                            ))}
                          </div>

                          {/* Action Button */}
                          {step.actionText && (
                            <button className="w-full py-3 bg-muted text-primary rounded-full font-bold text-xs uppercase tracking-widest flex items-center justify-center space-x-2 hover:bg-white transition-all shadow-lg">
                              <span>{step.actionText}</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
