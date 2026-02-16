"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

// Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";

import image1 from "../../assets/banner.jpg";
import image2 from "../../assets/banner2.jpg";
import image3 from "../../assets/banner3.jpg";
import Container from "./shared/Container";
import MyAwesomeButton from "./shared/MyAwesomeButton";

const slides = [
  {
    id: 1,
    image: image1,
    badge: "100% Healthy & Affordable",
    subTitle: "Trusted Organic",
    titleMain: "Discover The Joy Of",
    titleHighlight: "Organic Living",
    description: "Discover the pure taste and rich nutrition of our organic products grown without any harmful chemicals.",
  },
  {
    id: 2,
    image: image2,
    badge: "Fresh From Farm",
    subTitle: "Eco-Friendly",
    titleMain: "Eat Fresh To Stay",
    titleHighlight: "Healthy & Strong",
    description: "Our products are harvested daily to ensure you get the best quality nutrition right at your doorstep.",
  },
  {
    id: 3,
    image: image3,
    badge: "Premium Quality",
    subTitle: "Pure & Natural",
    titleMain: "Better Food For A",
    titleHighlight: "Better Life",
    description: "Switch to organic today and experience a life full of natural flavor and high energy.",
  },
];



// 1. Smooth Animation Variants Define kora
const fadeUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (custom) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: custom,
      duration: 0.8,
      ease: [0.25, 1, 0.5, 1], // Custom smooth cubic-bezier
    },
  }),
};

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative w-full">
      <Swiper
        // ... (Swiper settings ager motoi)
        modules={[Autoplay, EffectFade]}
        effect="fade"
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className="h-[500px] lg:h-screen"
      >
        {slides.map((s, index) => (
          <SwiperSlide key={s.id}>
            <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
              
              {/* Background Image Zoom (Slow & Smooth) */}
              <motion.div
                initial={{ scale: 1.2 }}
                animate={{ scale: activeIndex === index ? 1 : 1.2 }}
                transition={{ duration: 8, ease: "easeOut" }}
                className="absolute inset-0 w-full h-full"
              >
                <Image src={s.image} alt={s.titleMain} fill className="object-cover" />
              </motion.div>
              
              <div className="absolute inset-0 bg-black/40 z-10" />

              <div className="relative z-20 w-full">
                <Container className="text-white text-center">
                  <AnimatePresence mode="wait">
                    {activeIndex === index && (
                      <div className="space-y-6 overflow-hidden">
                        
                        {/* 1. Badge: Halka slow fade in */}
                        <motion.div
                          custom={0.4}
                          variants={fadeUpVariants}
                          initial="hidden"
                          animate="visible"
                          className="flex flex-col items-center gap-3"
                        >
                          <span className="bg-primary/90 backdrop-blur-sm px-5 py-2 rounded-full text-xs font-bold tracking-widest uppercase">
                            {s.badge} • {s.subTitle}
                          </span>
                        </motion.div>

                        {/* 2. Main Title: "Masked" effect - mone hobe invisible wall theke ber hoye asche */}
                        <div className="overflow-hidden py-2">
                           <motion.h1
                             custom={0.6}
                             variants={fadeUpVariants}
                             initial="hidden"
                             animate="visible"
                             className="text-3xl md:text-5xl lg:text-6xl font-black leading-[1.1]"
                           >
                             {s.titleMain}{" "}
                             <span className="text-secondary block lg:inline italic">
                               {s.titleHighlight}
                             </span>
                           </motion.h1>
                        </div>

                        {/* 3. Description: Shorter duration and more opacity */}
                        <motion.p
                          custom={0.8}
                          variants={fadeUpVariants}
                          initial="hidden"
                          animate="visible"
                          className="max-w-2xl mx-auto text-base lg:text-xl opacity-80 font-light"
                        >
                          {s.description}
                        </motion.p>
                       <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 1, duration: 0.5, type: "spring", stiffness: 100 }}
                          className="flex flex-wrap gap-4 justify-center mt-10"
                        >
                          <MyAwesomeButton href="/products" variant="primary">Shop Now</MyAwesomeButton>
                          <MyAwesomeButton href="/contact" variant="secondary">Contact Us</MyAwesomeButton>
                        </motion.div>

                      </div>
                    )}
                  </AnimatePresence>
                </Container>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}