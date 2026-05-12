import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from "lucide-react";
import agsLogo from "@/assets/ags-logo.png";

export default function Footer() {
  const textRef = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(textRef, { once: true, margin: "-10%" });

  const text = "ACCRA GRAMMAR SCHOOL";
  const letters = text.split("");

  return (
    <footer className="bg-primary text-white pt-24 pb-12 overflow-hidden relative">
      <div className="container mx-auto px-6 md:px-12 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          
          <div className="lg:col-span-4">
            <img src={agsLogo} alt="AGS Logo" className="h-16 w-auto mb-6" />
            <p className="text-white/70 text-sm leading-relaxed mb-8 max-w-sm">
              Founded in 1996, Accra Grammar School is Ghana's premier private international school, providing a world-class Cambridge curriculum from Pre-K to Junior High School.
            </p>
            <div className="flex gap-4">
              <a href="#" aria-label="Follow us on Instagram" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Like us on Facebook" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Follow us on Twitter" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 lg:col-start-6">
            <h4 className="font-serif text-lg mb-6 text-white/90">Quick Links</h4>
            <ul className="space-y-4">
              {[
                { name: "Admissions", href: "/admissions" },
                { name: "Academics", href: "/academics" },
                { name: "Campus Life", href: "/campus-life" },
                { name: "Tuition & Fees", href: "/admissions#tuition" },
                { name: "News & Events", href: "/insights" }
              ].map(link => (
                <li key={link.name}>
                  <a href={link.href} className="text-white/60 hover:text-white text-sm transition-colors">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-serif text-lg mb-6 text-white/90">About AGS</h4>
            <ul className="space-y-4">
              {[
                { name: "Our History", href: "/about#legacy" },
                { name: "Leadership", href: "/about#leadership" },
                { name: "Framework", href: "/about#framework" },
                { name: "Accreditation", href: "/about#accreditation" },
                { name: "Community", href: "/about#community" }
              ].map(link => (
                <li key={link.name}>
                  <a href={link.href} className="text-white/60 hover:text-white text-sm transition-colors">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-serif text-lg mb-6 text-white/90">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-white/60">
                <MapPin className="w-5 h-5 shrink-0 text-white/40" />
                <span>Accra, Ghana<br/>West Africa</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/60">
                <Phone className="w-5 h-5 shrink-0 text-white/40" />
                <a href="tel:+233277000034" className="hover:text-white transition-colors">+233 (0)27-700-0034</a>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/60">
                <Mail className="w-5 h-5 shrink-0 text-white/40" />
                <a href="mailto:admin@agsedu.org" className="hover:text-white transition-colors">admin@agsedu.org</a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 w-full flex justify-center items-center pb-8 border-b border-white/10 mb-8">
        <h2 
          ref={textRef}
          className="text-[6.8vw] leading-none font-serif text-center whitespace-nowrap overflow-hidden tracking-tighter transform scale-y-[1.5] origin-bottom w-full"
        >
          {letters.map((letter, i) => (
            <motion.span
              key={i}
              initial={{ y: "100%", opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : { y: "100%", opacity: 0 }}
              transition={{
                duration: 1.2,
                ease: [0.22, 1, 0.36, 1],
                delay: i * 0.04
              }}
              className="inline-block"
            >
              {letter === " " ? "\u00A0" : letter}
            </motion.span>
          ))}
        </h2>
      </div>

      <div className="container mx-auto px-6 text-center md:flex md:justify-between md:items-center text-xs text-white/40">
        <p>© {new Date().getFullYear()} Accra Grammar School. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0 justify-center">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
