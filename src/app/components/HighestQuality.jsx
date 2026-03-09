"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Container from "./shared/Container";

// মেইন ইমেজটি ইমপোর্ট করুন (আপনার পাথ অনুযায়ী)
import productCenter from "../../assets/organic-removebg-preview.png"; 

const featuresLeft = [
  {
    id: 1,
    title: "Handmade",
    desc: "Made with passion by 300+ curators across the country.",
    icon: "🌾", // আপনি এখানে Lucide Icon বা Image ব্যবহার করতে পারেন
    bgColor: "bg-yellow-100",
  },
  {
    id: 2,
    title: "100% Natural",
    desc: "Eat local, consume local, closer to nature.",
    icon: "🍎",
    bgColor: "bg-orange-100",
  },
  {
    id: 3,
    title: "Curated Products",
    desc: "Eat local, consume local, closer to nature.",
    icon: "🧺",
    bgColor: "bg-green-100",
  },
];

const featuresRight = [
  {
    id: 4,
    title: "Modern Farm",
    desc: "Made with passion by 300+ curators across the country.",
    icon: "🚜",
    bgColor: "bg-blue-100",
  },
  {
    id: 5,
    title: "Always Fresh",
    desc: "Eat local, consume local, closer to nature.",
    icon: "🍋",
    bgColor: "bg-purple-100",
  },
  {
    id: 6,
    title: "Sustainable",
    desc: "Chemical free consumption IN and ON your body.",
    icon: "🌸",
    bgColor: "bg-pink-100",
  },
];

export default function HighestQuality() {
  return (
    <section id="highest-quality" className="py-24 bg-[#FDFDFD] dark:bg-slate-950 transition-colors duration-500 overflow-hidden">
      <Container>
        {/* Header Text */}
        <div className="text-center mb-16">
          <motion.h4 
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-primary font-serif italic text-xl mb-2"
          >
            Our Products
          </motion.h4>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#003d29] dark:text-white"
          >
            Highest Quality
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 items-center gap-12">
          
          {/* Left Features */}
          <div className="space-y-12">
            {featuresLeft.map((item, index) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
                className="flex items-center gap-6 lg:text-right lg:flex-row-reverse"
              >
                <div className={`flex-shrink-0 w-16 h-16 ${item.bgColor} rounded-full flex items-center justify-center text-2xl shadow-md border-2 border-white`}>
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-1">{item.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Center Image with Infinite Bounce */}
          <div className="relative flex justify-center items-center">
            {/* Background Glow Effect */}
            <div className="absolute w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
            
            <motion.div
              animate={{
                y: [0, -20, 0], // নিচ থেকে উপরে এবং আবার নিচে
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-10 w-full max-w-[450px]"
            >
              <Image 
                src={productCenter} 
                alt="Highest Quality Organic Products" 
                className="w-full h-auto drop-shadow-2xl"
              />
            </motion.div>
          </div>

          {/* Right Features */}
          <div className="space-y-12">
            {featuresRight.map((item, index) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
                className="flex items-center gap-6"
              >
                <div className={`flex-shrink-0 w-16 h-16 ${item.bgColor} rounded-full flex items-center justify-center text-2xl shadow-md border-2 border-white`}>
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-1">{item.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </Container>
    </section>
  );
}