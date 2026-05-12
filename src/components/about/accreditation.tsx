import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const affiliations = [
  { name: "NEASC", logo: "https://www.neasc.org/sites/default/files/neasc_logo_0.png" },
  { name: "Cambridge Pathway", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/e/ef/Cambridge_Assessment_International_Education_Logo.svg/1200px-Cambridge_Assessment_International_Education_Logo.svg.png" },
  { name: "Council of Int. Schools", logo: "https://www.cois.org/uploaded/themes/CIS/images/logo-cis.png" },
  { name: "International Baccalaureate", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/2/23/International_Baccalaureate_Logo.svg/1200px-International_Baccalaureate_Logo.svg.png" },
  { name: "Ghana Education Service", logo: "https://ges.gov.gh/wp-content/uploads/2021/04/GES-LOGO.png" },
  { name: "Pearson Edexcel", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Pearson_logo.svg/1200px-Pearson_logo.svg.png" },
];

// Double the array for seamless infinite scroll
const carouselItems = [...affiliations, ...affiliations];

function Badge({ item }: { item: { name: string; logo: string } }) {
  const [error, setError] = useState(false);
  return (
    <div className="flex items-center justify-center w-64 h-32 px-10 py-8 bg-white border border-black/5 rounded-[24px] hover:scale-105 hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)] transition-all duration-700 cursor-pointer group shrink-0">
      {!error ? (
        <img 
          src={item.logo} 
          alt={item.name} 
          className="max-w-full max-h-full object-contain filter grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 ease-out"
          onError={() => setError(true)}
        />
      ) : (
        <span className="text-primary font-bold text-center text-sm">{item.name}</span>
      )}
    </div>
  );
}

export default function Accreditation() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="accreditation" ref={ref} className="py-28 md:py-40 bg-white text-primary relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 right-0 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[150px] translate-x-1/3 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] -translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-6 md:px-12 relative z-10 mb-20 md:mb-32">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="text-sm font-semibold tracking-[0.3em] text-primary uppercase">Accreditation</span>
            </div>
            <h3 className="global-section-title">
              A commitment to <br />
              <span className="italic text-accent">global standards.</span>
            </h3>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-4 lg:col-start-9 flex items-end"
          >
            <p className="text-lg text-foreground/60 font-light leading-relaxed">
              Our credibility is built on rigorous external evaluations. Every certificate and affiliation carries uncompromising global weight.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Infinite Logo Carousel */}
      <div className="relative w-full overflow-hidden flex py-10 border-y border-black/5 bg-[#F8F9FA]">
        {/* Fading Edges for depth */}
        <div className="absolute inset-y-0 left-0 w-24 md:w-48 bg-gradient-to-r from-[#F8F9FA] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 md:w-48 bg-gradient-to-l from-[#F8F9FA] to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex gap-6 md:gap-10 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 25,
          }}
        >
          {carouselItems.map((item, i) => (
            <Badge key={i} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
