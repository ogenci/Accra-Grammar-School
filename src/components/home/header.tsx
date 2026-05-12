import { useState, useRef, useEffect } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import { Menu, X, Phone, Mail, ArrowUpRight } from "lucide-react";
import agsLogo from "@/assets/ags-logo.png";

import { 
  History, 
  Compass, 
  ShieldCheck, 
  GraduationCap, 
  Users, 
  Globe,
  BookOpen,
  Sparkles,
  School,
  ClipboardCheck,
  Calendar,
  Search,
  CreditCard,
  Shirt,
  Star,
  Baby,
  Clock,
  Trophy,
  Heart,
  Utensils,
  Image as ImageIcon
} from "lucide-react";

type NavGroup = {
  name: string;
  href: string;
  isMega?: boolean;
  children?: { name: string; description: string; href?: string; icon?: any }[];
};

const navLinks: NavGroup[] = [
  { 
    name: "About", 
    href: "/about",
    isMega: true,
    children: [
      { name: "Identity", description: "Mission, Vision & Values", href: "/about#mission-vision", icon: Compass },
      { name: "Legacy", description: "Our Journey & Excellence", href: "/about#legacy", icon: History },
      { name: "Faculty", description: "Leadership & Faculty Heads", href: "/about#leadership", icon: Users },
      { name: "Academics", description: "Philosophy & Framework", href: "/about#framework", icon: GraduationCap },
      { name: "Credibility", description: "Accreditation & Standards", href: "/about#accreditation", icon: ShieldCheck },
      { name: "Experience", description: "Student Life & Culture", href: "/about#experience", icon: Star },
      { name: "Campus", description: "Facilities & Environment", href: "/about#facilities", icon: School },
      { name: "Belonging", description: "Community & Diversity", href: "/about#community", icon: Globe },
    ],
  },
  {
    name: "Academics",
    href: "/academics",
    children: [
      { name: "Foundation", description: "Foundational play & wonder", href: "/academics#foundation", icon: Baby },
      { name: "Primary", description: "Core skills & curiosity", href: "/academics#primary-school", icon: BookOpen },
      { name: "Junior High", description: "Identity & rigor", href: "/academics#junior-high", icon: GraduationCap },
      { name: "Curriculum", description: "Rigorous academic excellence", href: "/academics#curriculum", icon: Globe },
      { name: "Calendar", description: "Schedules & Events", href: "/academics#calendar", icon: Calendar },
    ],
  },
  {
    name: "Admissions",
    href: "/admissions",
    isMega: true,
    children: [
      { name: "Why AGS", description: "The Persuasion Core", href: "/admissions#why-ags", icon: Sparkles },
      { name: "Process", description: "The Enrollment Journey", href: "/admissions#process", icon: ClipboardCheck },
      { name: "Investment", description: "Tuition & Financial Aid", href: "/admissions#tuition", icon: CreditCard },
      { name: "Student Life", description: "Culture & Activities", href: "/admissions#life", icon: Shirt },
      { name: "Contact", description: "Admissions Liaison", href: "/admissions#contact-admissions", icon: Phone },
      { name: "FAQ", description: "Answers & Clarity", href: "/admissions#faq", icon: Search },
    ],
  },
  { 
    name: "Campus Life", 
    href: "/campus-life",
    children: [
      { name: "Daily Rhythm", description: "A day in the AGS life", href: "/campus-life#rhythm", icon: Clock },
      { name: "Co-Curricular", description: "Sports, Arts & Clubs", href: "/campus-life#activities", icon: Trophy },
      { name: "Wellbeing", description: "Pastoral care & Houses", href: "/campus-life#wellbeing", icon: Heart },
      { name: "Dining", description: "The extended family table", href: "/campus-life#dining", icon: Utensils },
      { name: "Leadership", description: "Shaping global citizens", href: "/campus-life#leadership", icon: Users },
      { name: "Gallery", description: "Captured moments", href: "/campus-life#gallery", icon: ImageIcon },
    ]
  },
  { name: "Insights", href: "/insights" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openMobileSection, setOpenMobileSection] = useState<string | null>(null);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  // Handles same-page anchor clicks: if we're already on the target page,
  // skip navigation and directly scroll to the element.
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const [path, hash] = href.split("#");
    if (!hash) return; // no anchor — let wouter handle it normally
    const currentPath = window.location.pathname.replace(/\/$/, "") || "/";
    const targetPath = path.replace(/\/$/, "") || "/";
    if (currentPath === targetPath) {
      e.preventDefault();
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      setOpenDropdown(null);
      setMobileMenuOpen(false);
    }
  };

  const { scrollY } = useScroll();
  
  // Smooth scroll progress
  const scrollProgress = useSpring(useTransform(scrollY, [0, 60], [0, 1]), {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001
  });

  // Fast progress specifically for the CTA to avoid perceived delay
  const ctaScrollProgress = useTransform(scrollY, [0, 40], [0, 1]);

  // Animated properties based on scroll
  const headerWidth = useTransform(scrollProgress, [0, 1], ["100%", "85%"]);
  const headerMaxWidth = useTransform(scrollProgress, [0, 1], ["1400px", "1088px"]); // 1088px is 85% of 1280px
  const headerY = useTransform(scrollProgress, [0, 1], [0, 16]);
  const headerRadius = useTransform(scrollProgress, [0, 1], [0, 24]);
  const headerBg = useTransform(
    scrollProgress,
    [0, 1],
    ["rgba(255, 255, 255, 0)", "rgba(247, 243, 236, 0.85)"]
  );
  const headerBorder = useTransform(
    scrollProgress,
    [0, 1],
    ["1px solid rgba(255, 255, 255, 0)", "1px solid rgba(1, 27, 58, 0.08)"]
  );
  const headerShadow = useTransform(
    scrollProgress,
    [0, 1],
    ["0px 0px 0px rgba(0,0,0,0)", "0px 20px 40px -15px rgba(1, 27, 58, 0.12)"]
  );
  const topBarHeight = useTransform(scrollProgress, [0, 0.5], ["36px", "0px"]);
  const topBarOpacity = useTransform(scrollProgress, [0, 0.3], [1, 0]);
  
  const headerPaddingX = useTransform(scrollProgress, [0, 1], ["40px", "15px"]);
  const headerPaddingY = useTransform(scrollProgress, [0, 1], ["12px", "10px"]);
  
  const textColor = useTransform(
    scrollProgress,
    [0, 0.8],
    ["rgba(255, 255, 255, 1)", "rgba(1, 27, 58, 1)"]
  );
  const textMutedColor = useTransform(
    scrollProgress,
    [0, 0.8],
    ["rgba(255, 255, 255, 0.6)", "rgba(1, 27, 58, 0.6)"]
  );

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex flex-col items-center pointer-events-none px-4">
      {/* Top utility bar - spans full width but controlled separately */}
      <motion.div
        style={{ height: topBarHeight, opacity: topBarOpacity }}
        className="w-full max-w-7xl overflow-hidden bg-primary text-white/90 text-[10px] tracking-[0.2em] uppercase pointer-events-auto rounded-b-[12px]"
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between h-9">
          <div className="hidden md:flex items-center gap-6">
            <a href="tel:+233277000034" className="flex items-center gap-2 hover:text-white transition-colors">
              <Phone className="w-3 h-3" /> +233 (0)27 700 0034
            </a>
            <a href="mailto:admin@agsedu.org" className="flex items-center gap-2 hover:text-white transition-colors">
              <Mail className="w-3 h-3" /> admin@agsedu.org
            </a>
          </div>
          <div className="flex items-center gap-6">
            <span className="hidden sm:inline text-white/60">Accra, Ghana</span>
            <a href="#" className="flex items-center gap-1.5 text-[#E6C896] hover:text-white transition-colors">
              Parent Portal <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </motion.div>

      {/* Main header - the shrinking part */}
      <motion.header
        style={{
          width: isDesktop ? headerWidth : "100%",
          maxWidth: isDesktop ? headerMaxWidth : "100%",
          y: headerY,
          backgroundColor: (!isDesktop && mobileMenuOpen) ? "rgba(247, 243, 236, 0.98)" : headerBg,
          border: (!isDesktop && mobileMenuOpen) ? "1px solid rgba(1, 27, 58, 0.08)" : headerBorder,
          borderRadius: (!isDesktop && mobileMenuOpen) ? 24 : headerRadius,
          boxShadow: (!isDesktop && mobileMenuOpen) ? "0px 20px 40px -15px rgba(1, 27, 58, 0.12)" : headerShadow,
          backdropFilter: useTransform(scrollProgress, [0, 1], ["blur(0px)", "blur(12px)"]),
        }}
        className="pointer-events-auto relative mt-0 mx-auto"
      >
        <motion.div 
          style={{ 
            paddingLeft: isDesktop ? headerPaddingX : "24px",
            paddingRight: isDesktop ? headerPaddingX : "24px",
            paddingTop: isDesktop ? headerPaddingY : "12px",
            paddingBottom: isDesktop ? headerPaddingY : "12px"
          }}
          className="container mx-auto flex items-center justify-between"
        >
          {/* Left: Brand */}
          <div className="flex-1 flex justify-start">
            <Link href="/">
              <div className="flex items-center gap-3 cursor-pointer group">
                <motion.div 
                  style={{ scale: useTransform(scrollProgress, [0, 1], [1, 0.8]) }}
                  className="relative h-10 w-10 shrink-0"
                >
                  <img src={agsLogo} alt="Accra Grammar School" className="h-full w-full object-contain" />
                </motion.div>
                <div className="hidden sm:flex flex-col leading-none">
                  <motion.span
                    style={{ color: (!isDesktop && mobileMenuOpen) ? "rgba(1, 27, 58, 1)" : textColor }}
                    className="font-serif text-[15px] tracking-[-0.01em] whitespace-nowrap"
                  >
                    AGS
                  </motion.span>
                  <motion.span
                    style={{ color: (!isDesktop && mobileMenuOpen) ? "rgba(1, 27, 58, 0.6)" : textMutedColor }}
                    className="text-[8.5px] uppercase tracking-[0.45em] mt-1"
                  >
                    EST • 96 • GH
                  </motion.span>
                </div>
              </div>
            </Link>
          </div>

          {/* Center: Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative"
                onMouseEnter={() => link.children && setOpenDropdown(link.name)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link asChild href={link.href}>
                  <motion.a
                    style={{ color: textColor }}
                    className="relative inline-flex items-center gap-1 px-3.5 py-1.5 text-[12.5px] font-medium tracking-wide group rounded-full hover:bg-black/5 transition-all duration-300 cursor-pointer"
                  >
                    <span className="relative z-10">
                      {link.name}
                    </span>
                    {link.children && (
                      <svg 
                        width="8" 
                        height="5" 
                        viewBox="0 0 8 5" 
                        fill="none" 
                        xmlns="http://www.w3.org/2000/svg"
                        className={`transition-transform duration-500 relative z-10 opacity-60 group-hover:opacity-100 ${
                          openDropdown === link.name ? "rotate-180" : ""
                        }`}
                      >
                        <path d="M1 1L4 4L7 1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </motion.a>
                </Link>

                <AnimatePresence>
                  {link.children && openDropdown === link.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.1, ease: "easeOut" }}
                      className={`absolute top-full left-1/2 -translate-x-1/2 pt-4 ${link.isMega ? "w-[640px]" : "w-[360px]"}`}
                    >
                      <div className="bg-background/98 backdrop-blur-2xl border border-border/50 rounded-[24px] shadow-[0_40px_80px_-15px_rgba(1,27,58,0.25)] p-4 overflow-hidden">
                        <div className={link.isMega ? "grid grid-cols-2 gap-2" : "flex flex-col gap-1"}>
                          {link.children.map((child) => {
                            const ChildIcon = child.icon;
                            return (
                              <Link asChild key={child.name} href={child.href || "#"}>
                                <a
                                  className="block p-4 rounded-[18px] hover:bg-primary/5 transition-all duration-300 group/item"
                                  onClick={(e) => handleNavClick(e, child.href || "#")}
                                >
                                  <div className="flex items-start gap-4">
                                    {child.icon && (
                                      <div className="mt-1 w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center group-hover/item:bg-accent group-hover/item:text-primary transition-colors shrink-0">
                                        <ChildIcon className="w-5 h-5 transition-transform duration-500 group-hover/item:scale-110" />
                                      </div>
                                    )}
                                    <div className="flex-1">
                                      <div className="flex items-center justify-between">
                                        <div className="font-serif text-[15.5px] text-foreground group-hover/item:text-primary transition-colors">
                                          {child.name}
                                        </div>
                                        <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground/30 opacity-0 group-hover/item:opacity-100 transition-all transform group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5" />
                                      </div>
                                      <div className="text-[12px] text-muted-foreground mt-1 leading-relaxed line-clamp-1">
                                        {child.description}
                                      </div>
                                    </div>
                                  </div>
                                </a>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* Right: CTA */}
          <div className="flex-1 flex justify-end items-center gap-6">
            <Link href="/admissions#process">
              <motion.a
                className="group hidden lg:inline-flex relative items-center gap-2 rounded-full pl-6 pr-5 py-3 text-[12px] font-bold uppercase tracking-[0.15em] transition-all duration-500 overflow-hidden hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                style={{
                  backgroundColor: useTransform(ctaScrollProgress, [0, 1], ["rgba(255, 255, 255, 1)", "rgba(1, 27, 58, 1)"]),
                  color: useTransform(ctaScrollProgress, [0, 1], ["rgba(1, 27, 58, 1)", "rgba(255, 255, 255, 1)"]),
                }}
              >
                <span className="relative z-10">Apply Now</span>
                <motion.span 
                  style={{ 
                      backgroundColor: useTransform(ctaScrollProgress, [0, 1], ["rgba(1, 27, 58, 1)", "rgba(230, 200, 150, 1)"]),
                      color: useTransform(ctaScrollProgress, [0, 1], ["rgba(255, 255, 255, 1)", "rgba(1, 27, 58, 1)"])
                  }}
                  className="relative z-10 inline-flex items-center justify-center w-5 h-5 rounded-full transition-transform duration-500 group-hover:rotate-45"
                >
                  <ArrowUpRight className="w-3 h-3" />
                </motion.span>
                {/* Subtle hover overlay for seamless transition */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 bg-current pointer-events-none" />
              </motion.a>
            </Link>
            {/* Mobile Toggle */}
            <button
              className="lg:hidden p-2 rounded-full hover:bg-black/5 transition-colors"
              onClick={() => {
                setMobileMenuOpen(!mobileMenuOpen);
                if (mobileMenuOpen) setOpenMobileSection(null);
              }}
              aria-label="Toggle menu"
            >
              <motion.div style={{ color: mobileMenuOpen ? "rgba(1, 27, 58, 1)" : textColor }}>
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.div>
            </button>
          </div>
        </motion.div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden bg-background/95 backdrop-blur-xl border-t border-border/50 overflow-hidden"
            >
              <div className="p-8 flex flex-col gap-2">
                {navLinks.map((link, idx) => (
                  <div key={link.name}>
                    {link.children ? (
                      // Parent with children — accordion toggle
                      <button
                        className="w-full text-left text-2xl font-serif text-primary py-4 px-4 rounded-[12px] hover:bg-primary/5 flex items-center justify-between group transition-colors cursor-pointer"
                        onClick={() => setOpenMobileSection(openMobileSection === link.name ? null : link.name)}
                      >
                        {link.name}
                        <svg 
                          width="12" 
                          height="8" 
                          viewBox="0 0 12 8" 
                          fill="none" 
                          xmlns="http://www.w3.org/2000/svg"
                          className={`text-muted-foreground transition-transform duration-500 ${
                            openMobileSection === link.name ? "rotate-180" : ""
                          }`}
                        >
                          <path d="M1 1L6 7L11 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </button>
                    ) : (
                      // Leaf link — navigate directly
                      <Link asChild href={link.href}>
                        <motion.a
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.1 + idx * 0.05 }}
                          className="text-2xl font-serif text-primary py-4 px-4 rounded-[12px] hover:bg-primary/5 flex items-center justify-between group transition-colors cursor-pointer"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {link.name}
                          <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                        </motion.a>
                      </Link>
                    )}

                    <AnimatePresence>
                      {link.children && openMobileSection === link.name && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pl-6 flex flex-col gap-1 pb-4">
                            {link.children.map((child, cIdx) => {
                              const ChildIcon = child.icon;
                              return (
                                <Link asChild key={child.name} href={child.href || "#"}>
                                  <motion.a
                                    initial={{ x: -10, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: cIdx * 0.04 }}
                                    onClick={(e) => {
                                      handleNavClick(e, child.href || "#");
                                      setMobileMenuOpen(false);
                                      setOpenMobileSection(null);
                                    }}
                                    className="text-[15px] font-medium text-muted-foreground py-2.5 px-4 rounded-[8px] hover:bg-primary/5 flex items-center justify-between transition-colors cursor-pointer group"
                                  >
                                    <div className="flex items-center gap-3">
                                      {ChildIcon && <ChildIcon className="w-4 h-4 text-accent/60 group-hover:text-accent transition-colors" />}
                                      {child.name}
                                    </div>
                                    <ArrowUpRight className="w-3.5 h-3.5 opacity-30" />
                                  </motion.a>
                                </Link>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
                <Link href="/admissions#process">
                  <motion.a
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    onClick={() => setMobileMenuOpen(false)}
                    className="mt-8 inline-flex items-center justify-center gap-3 w-full bg-primary text-primary-foreground rounded-full py-4 text-sm font-semibold shadow-lg shadow-primary/20 cursor-pointer"
                  >
                    Apply Now <ArrowUpRight className="w-4 h-4" />
                  </motion.a>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </div>
  );
}
