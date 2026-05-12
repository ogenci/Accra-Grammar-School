import { motion } from "framer-motion";
import { Search, MessageSquare, CheckCircle } from "lucide-react";

const evaluations = [
  {
    title: "Placement Test",
    description: "An academic evaluation to determine current literacy and numeracy levels, ensuring optimal divisional placement.",
    icon: Search
  },
  {
    title: "Institutional Interview",
    description: "A conversation with parents and the candidate to ensure alignment with the school's heritage and values.",
    icon: MessageSquare
  },
  {
    title: "Committee Review",
    description: "A holistic final review of the student's profile by our specialized Admissions Committee.",
    icon: CheckCircle
  }
];

export default function Assessments() {
  return (
    <section id="assessments" className="py-24 md:py-32 bg-[#F2F0E9]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <h2 className="text-sm font-semibold tracking-[0.3em] text-primary uppercase mb-4">Academic Evaluation</h2>
          <h3 className="text-4xl md:text-6xl font-serif text-foreground">The Assessment Process</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {evaluations.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-white shadow-xl mb-10 text-primary">
                  <Icon className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-serif text-primary mb-4">{item.title}</h4>
                <p className="text-foreground/60 font-light leading-relaxed max-w-sm mx-auto">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
