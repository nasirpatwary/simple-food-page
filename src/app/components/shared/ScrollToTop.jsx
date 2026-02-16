"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react"; // lucide-react ব্যবহার করা হয়েছে আইকনের জন্য

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  
  // স্ক্রল প্রগ্রেস ট্র্যাক করার জন্য Framer Motion হুক
  const { scrollYProgress } = useScroll();
  
  // প্রগ্রেস বারটিকে আরও স্মুথ করার জন্য Spring physics ব্যবহার
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    // ২৫০ পিক্সেল স্ক্রল করলে বাটনটি দেখাবে
    const toggleVisibility = () => {
      if (window.scrollY > 150) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 cursor-pointer"
        >
          {/* Circular Progress Path */}
          <svg width="60" height="60" viewBox="0 0 100 100" className="transform -rotate-90">
            {/* Background Circle */}
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="currentColor"
              strokeWidth="6"
              fill="transparent"
              className="text-slate-200 dark:text-slate-800"
            />
            {/* Animated Progress Circle (আপনার স্ক্রিনশটের মতো সবুজ বার) */}
            <motion.circle
              cx="50"
              cy="50"
              r="40"
              stroke="#16a34a" // সবুজ কালার (Tailwind text-primary)
              strokeWidth="6"
              strokeLinecap="round"
              fill="transparent"
              style={{
                pathLength: scrollYProgress // এটি অটোমেটিক ০ থেকে ১ পর্যন্ত অ্যানিমেট হবে
              }}
            />
          </svg>

          {/* Center Arrow Icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-slate-900 dark:bg-primary text-white p-3 rounded-full shadow-md">
              <ArrowUp size={24} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}