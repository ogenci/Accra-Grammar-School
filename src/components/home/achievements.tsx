import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Award, ArrowUpRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow, Pagination, Navigation } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";

import student1 from "@/assets/student-1.png";
import student2 from "@/assets/student-2.png";
import student3 from "@/assets/student-3.png";
import studentSports from "@/assets/student-sports.png";
import studentArts from "@/assets/student-arts.png";
import studentScience from "@/assets/student-science.png";
import studentDebate from "@/assets/student-debate.png";

type Achievement = {
  img: string;
  name: string;
  achievement: string;
  category: string;
  year: string;
};

const cards: Achievement[] = [
  {
    img: student2,
    name: "Marcus T.",
    achievement: "Accepted: Yale University",
    category: "University",
    year: "2025",
  },
  {
    img: studentSports,
    name: "Adwoa B.",
    achievement: "MVP: Inter-School Athletics",
    category: "Sports",
    year: "2025",
  },
  {
    img: student1,
    name: "Amara D.",
    achievement: "Gold: National Math Olympiad",
    category: "STEM",
    year: "2025",
  },
  {
    img: studentArts,
    name: "Esi K.",
    achievement: "1st Place: West Africa Piano Festival",
    category: "Arts",
    year: "2024",
  },
  {
    img: student3,
    name: "Kwame O.",
    achievement: "AGS Spider of the Year",
    category: "Leadership",
    year: "2025",
  },
  {
    img: studentScience,
    name: "Yaw M.",
    achievement: "Finalist: Pan-African Science Fair",
    category: "STEM",
    year: "2024",
  },
  {
    img: studentDebate,
    name: "Ama O.",
    achievement: "Champion: National Debate League",
    category: "Public Speaking",
    year: "2025",
  },
];

function StatChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[10px] border border-white/10 bg-white/[0.04] backdrop-blur-md px-4 py-3 text-left">
      <div className="font-serif text-2xl text-white leading-none">{value}</div>
      <div className="text-[9px] uppercase tracking-[0.2em] text-white/50 mt-1">{label}</div>
    </div>
  );
}

export default function Achievements() {
  const [activeIndex, setActiveIndex] = useState(0);

  const swiperStyles = `
    .achievements-swiper {
      width: 100%;
      padding-top: 20px;
      padding-bottom: 20px;
    }
    .achievements-swiper .swiper-slide {
      background-position: center;
      background-size: cover;
      width: 260px;
      height: 480px;
      filter: blur(1px) grayscale(0.1);
      transition: all 0.6s cubic-bezier(0.22, 1, 0.36, 1);
      opacity: 0.7;
      transform: scale(0.9);
    }
    .achievements-swiper .swiper-slide-active {
      filter: blur(0) grayscale(0);
      opacity: 1;
      transform: scale(1.15);
      z-index: 10;
    }
    @media (min-width: 768px) {
      .achievements-swiper .swiper-slide {
        width: 320px;
        height: 580px;
      }
    }
    .swiper-pagination-bullets.swiper-pagination-horizontal {
      position: static !important;
      width: auto !important;
      margin: 0 !important;
    }
    .swiper-pagination-bullet {
      background: rgba(255, 255, 255, 0.2);
      opacity: 1;
      width: 10px;
      height: 3px;
      border-radius: 1.5px;
      transition: all 0.3s;
    }
    .swiper-pagination-bullet-active {
      background: #E6C896;
      width: 24px;
    }
    .swiper-button-next:after, .swiper-button-prev:after {
      display: none;
    }
    .custom-nav-btn {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      display: flex;
      align-items: center;
      justify-content: center;
      color: #E6C896;
      transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
      cursor: pointer;
    }
    .custom-nav-btn:hover {
      background: #E6C896;
      color: #011B3A;
      transform: scale(1.1);
    }
  `;

  return (
    <section className="relative py-24 md:py-32 bg-primary overflow-hidden">
      <style>{swiperStyles}</style>
      <div className="absolute inset-0 pointer-events-none opacity-[0.05] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="max-w-4xl mb-12 md:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold tracking-[0.3em] text-accent uppercase mb-4 block"
          >
            Spider Achievements
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-7xl font-serif text-white leading-[1.05] mb-8"
          >
            Excellence <br />
            <span className="italic text-white/40">Beyond Boundaries.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-white/60 font-light leading-relaxed max-w-2xl"
          >
            A glimpse of what our students are accomplishing this year: on stage, in the lab,
            and on the world's prestigious campuses.
          </motion.p>
        </div>

        {/* Swiper Coverflow Carousel */}
        <div className="relative w-full overflow-hidden">
          <Swiper
            effect={"coverflow"}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={"auto"}
            loop={true}
            speed={800}
            spaceBetween={30}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 100,
              modifier: 2,
              slideShadows: false,
            }}
            pagination={{ clickable: true }}
            navigation={{
              nextEl: ".custom-next",
              prevEl: ".custom-prev",
            }}
            modules={[EffectCoverflow, Autoplay, Pagination, Navigation]}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            className="achievements-swiper"
          >
            {cards.map((card, index) => (
              <SwiperSlide key={index} className="rounded-[24px] overflow-hidden group">
                <div className="relative w-full h-full">
                  <img
                    src={card.img}
                    alt={card.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  {/* Subtle Bottom Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-[.swiper-slide-active]:opacity-100 h-1/2 mt-auto" />
                  
                  {/* Content Reveal for Active Slide */}
                  <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10 z-10 opacity-0 transform translate-y-8 transition-all duration-700 delay-300 group-[.swiper-slide-active]:opacity-100 group-[.swiper-slide-active]:translate-y-0">
                    <div className="flex items-center gap-3 text-accent mb-4">
                      <span className="text-[10px] uppercase tracking-[0.4em] font-bold">Class of {card.year}</span>
                    </div>
                    <h4 className="font-serif text-3xl md:text-5xl text-white leading-tight mb-4 tracking-tight">
                      {card.name}
                    </h4>
                    <p className="text-white/70 text-sm md:text-lg font-light leading-relaxed mb-1">
                      {card.achievement}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Highly Compact Unified Control Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row justify-between items-center gap-6 mt-2 py-4"
        >
          {/* Left: Toned Down Stats */}
          <div className="flex gap-3">
            <StatChip label="Top Universities" value="38" />
            <StatChip label="Awards 24/25" value="120+" />
          </div>

          {/* Center: Minimalist Controls */}
          <div className="flex items-center gap-8 px-8 py-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <div className="custom-nav-btn custom-prev">
              <ArrowUpRight className="w-4 h-4 rotate-[-135deg]" />
            </div>
            <div className="swiper-pagination !flex !items-center !gap-2" />
            <div className="custom-nav-btn custom-next">
              <ArrowUpRight className="w-4 h-4 rotate-[45deg]" />
            </div>
          </div>
          
          {/* Right: Results CTA */}
          <a
            href="#"
            className="group relative inline-flex shrink-0 items-center gap-3 rounded-full bg-white pl-6 pr-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.15em] text-primary transition-all duration-500 overflow-hidden hover:scale-[1.02]"
          >
            <span className="relative z-10">Class of 2025 Results</span>
            <span className="relative z-10 inline-flex items-center justify-center w-4 h-4 rounded-full bg-primary text-white transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight className="w-3 h-3" />
            </span>
            <div className="absolute inset-0 bg-white group-hover:bg-[#f8f5f0] transition-colors duration-500" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
