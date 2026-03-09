"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import Image from "next/image";

import Container from "./shared/Container";

// Your asset imports
import a from "../../assets/category/a.jpg";
import b from "../../assets/category/b.jpg";
import c from "../../assets/category/c.jpg";
import d from "../../assets/category/d.jpg";
import e from "../../assets/category/e.jpg";
import f from "../../assets/category/f.jpg";
import g from "../../assets/category/g.jpg";
import h from "../../assets/category/h.jpg";
import i from "../../assets/category/i.jpg";
import j from "../../assets/category/j.jpg";
import k from "../../assets/category/k.jpg";
import l from "../../assets/category/l.jpg";
import m from "../../assets/category/m.jpg";
import n from "../../assets/category/n.jpg";
import o from "../../assets/category/o.jpg";
import p from "../../assets/category/p.jpg";
import q from "../../assets/category/q.jpg";
import r from "../../assets/category/r.jpg";

const categories = [
  { id: 1, name: "Beverages", image: a, img: b },
  { id: 2, name: "Health & Wellness", image: c, img: d },
  { id: 3, name: "Grocery & Staples", image: e, img: f },
  { id: 4, name: "Fruits & Vegetables", image: g, img: h },
  { id: 5, name: "Dairy Bread & Eggs", image: i, img: j },
  { id: 6, name: "Package Foods", image: k, img: l },
  { id: 7, name: "Fresh Milk", image: m, img: n }, 
  { id: 8, name: "Frozen Foods", image: o, img: p }, 
  { id: 9, name: "Fresh Drinks", image: q, img: r },
];

// Framer Motion Variants for the "Swap" Effect
const primaryImageVariants = {
  initial: { y: 0, opacity: 1 },
  hover: { y: "-100%", opacity: 0 },
};

const secondaryImageVariants = {
  initial: { y: "100%", opacity: 0 },
  hover: { y: 0, opacity: 1 },
};

export default function CategorySlider() {
  return (
    <section id="category" className="py-16 transition-colors duration-500">
      <Container>
        <div className="mb-10 text-center lg:text-left">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold">
            Shop By <span className="text-primary">Categories</span>
          </h2>
        </div>

        <Swiper
          modules={[Autoplay]}
          speed={1500}
          spaceBetween={20}
          slidesPerView={2}
          loop={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 3 },
            1024: { slidesPerView: 5 },
            1280: { slidesPerView: 6 },
          }}
          className=""
        >
          {categories.map((cat) => (
            <SwiperSlide key={cat.id}>
              {/* Parent motion.div controls the "hover" state for all children */}
              <motion.div
                initial="initial"
                whileHover="hover"
                className="flex flex-col items-center group cursor-pointer"
              >
                <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-lg group-hover:border-primary transition-colors duration-500">
                  {/* Primary Image: Slides from Center to Top */}
                  <motion.div
                    variants={primaryImageVariants}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50" />
                  </motion.div>

                  {/* Secondary Image: Slides from Bottom to Center */}
                  <motion.div
                    variants={secondaryImageVariants}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={cat.img}
                      alt={`${cat.name} hover`}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-primary/50" />
                  </motion.div>

                  {/* Text Overlay: Remains centered but could also be animated */}
                  <div className="absolute inset-0 flex items-center justify-center p-4 z-10 pointer-events-none">
                    <span className="text-white text-xs md:text-sm font-bold text-center leading-tight drop-shadow-md">
                      {cat.name}
                    </span>
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </section>
  );
}
