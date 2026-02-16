"use client";
import { useEffect } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import Container from "./shared/Container";

const Counter = ({ value }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest).toLocaleString());

  useEffect(() => {
    const animation = animate(count, value, { duration: 2, ease: "easeOut" });
    return animation.stop;
  }, [value]);

  return <motion.span>{rounded}</motion.span>;
};

const Statistics = () => {
  const stats = [
  { id: 1, label: "Satisfied Clients", value: 1542, icon: "👤" },
  { id: 2, label: "Expert Team", value: 182, icon: "👥" },
  { id: 3, label: "Activate Products", value: 285, icon: "📦" },
  // নতুন ৩টি এলিমেন্ট নিচে যোগ করা হলো:
  { id: 4, label: "Daily Deliveries", value: 450, icon: "🚚" },
  { id: 5, label: "Organic Farms", value: 75, icon: "🌱" },
  { id: 6, label: "Positive Reviews", value: 920, icon: "⭐" },
];

  return (
    <div className="py-16 transition-colors duration-500">
      <Container>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {stats.map((stat, index) => (
            <div key={stat.id} className="flex items-center gap-4 group">
              {/* Icon Section */}
              <div className="text-4xl md:text-5xl text-orange-500">
                {stat.icon}
              </div>

              {/* Text Section */}
              <div className="flex flex-col">
                <h3 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white flex items-center">
                  <Counter value={stat.value} />
                  <span className="text-orange-500 ml-1">+</span>
                </h3>
                <p className="text-sm md:text-base font-medium text-gray-600 dark:text-gray-400">
                  {stat.label}
                </p>
              </div>

              {/* Divider (Hidden on last item) */}
              {index !== stats.length - 1 && (
                <div className="hidden md:block h-12 w-[1px] bg-gray-300 dark:bg-gray-700 ml-8" />
              )}
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default Statistics;