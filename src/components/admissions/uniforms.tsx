import { motion } from "framer-motion";
import { User, Shirt } from "lucide-react";

export default function Uniforms() {
  return (
    <section id="uniforms" className="py-24 md:py-32 bg-[#F2F0E9] overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <h2 className="text-sm font-semibold tracking-[0.3em] text-primary uppercase mb-4">The AGS Identity</h2>
          <h3 className="global-section-title mb-8">
            Elegance in <span className="italic text-accent">presentation.</span>
          </h3>
          <p className="text-lg text-foreground/60 font-light leading-relaxed">
            Our uniform represents a shared identity and a commitment to institutional excellence. We uphold high standards of personal presentation as a reflection of our students' respect for themselves and their community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-12 rounded-[32px] shadow-sm border border-border"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-primary">
                <User className="w-6 h-6" />
              </div>
              <h4 className="text-3xl font-serif text-primary">Girls' Attire</h4>
            </div>
            <ul className="space-y-6">
              {[
                "Grey knee-length pinafore dress",
                "White short-sleeved blouse",
                "Black flat shoes & white socks",
                "Natural hair styles only"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-foreground/70">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span className="text-lg font-light">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-12 rounded-[32px] shadow-sm border border-border"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-primary">
                <Shirt className="w-6 h-6" />
              </div>
              <h4 className="text-3xl font-serif text-primary">Boys' Attire</h4>
            </div>
            <ul className="space-y-6">
              {[
                "Grey knee-length shorts",
                "White short-sleeved shirt",
                "Black flat shoes & grey socks",
                "Groomed low-cut natural hair"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-foreground/70">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span className="text-lg font-light">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 p-8 bg-primary text-white rounded-[24px] text-center"
        >
          <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary mb-2">Friday Casual</p>
          <p className="text-xl font-serif">On Fridays, students wear the signature AGS White and Blue Polo Shirt.</p>
        </motion.div>
      </div>
    </section>
  );
}
