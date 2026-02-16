"use client";

import { useState, useEffect } from "react";
import { 
  motion, 
  AnimatePresence, 
  useScroll, 
  useMotionValueEvent 
} from "framer-motion";
import {
  Search,
  ShoppingCart,
  X,
  Menu,
  Leaf,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Container from "./Container";

const links = [
  { name: "About", path: "#about"},
  { name: "Features", path: "#features"},
  { name: "Highest Quality", path: "#highest-quality"},
  { name: "Products", path: "#products"}
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();

  // Scroll logic using Framer Motion
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    
    // 1. Hide on scroll down, Show on scroll up
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }

    // 2. Background styling change on scroll
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  const user = true; 
  const filteredLinks = links.filter((link) => !link.isPrivate || user);

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: "-120%" }, // Purapuri screen-er baire chole jabe
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <Container>
        <nav className={`
          flex items-center justify-between p-2 lg:p-3 rounded-full transition-all duration-500 border
          ${isScrolled 
            ? "bg-white/80 dark:bg-black/40 backdrop-blur-xl shadow-2xl border-white/20 dark:border-white/10 mx-2 lg:mx-0" 
            : "bg-white/70 dark:bg-white/5 backdrop-blur-md border-transparent"
          }`}
        >
          
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-2 cursor-pointer ml-2">
            <motion.div 
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="w-9 h-9 bg-primary rounded-full flex items-center justify-center text-white shadow-lg shadow-primary/30"
            >
              <Leaf size={20} />
            </motion.div>
            <span className="text-xl lg:text-2xl font-black tracking-tight text-slate-900 dark:text-white">
              Organo
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <ul className="hidden lg:flex items-center gap-1">
            {filteredLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className={`relative px-4 py-2 rounded-full font-medium text-sm transition-colors ${
                      isActive ? "text-primary dark:text-secondary" : "text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span 
                        layoutId="activeTab"
                        className="absolute inset-0 bg-primary/10 dark:bg-white/10 rounded-full -z-10"
                        transition={{ type: "spring", duration: 0.6 }}
                      />
                    )}
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Action Icons & CTA */}
          <div className="flex items-center gap-2 lg:gap-4">
            <div className="hidden xl:flex items-center bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/10 rounded-full px-4 py-1.5 w-40 focus-within:w-52 transition-all">
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent border-none outline-none text-xs w-full text-slate-900 dark:text-white"
              />
              <Search size={14} className="text-slate-500" />
            </div>

            <div className="flex items-center gap-2">
              <div className="relative p-2 rounded-full text-slate-700 dark:text-white hover:bg-primary/10 transition-colors">
                <ShoppingCart size={20} />
                <span className="absolute top-0 right-0 bg-primary text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white dark:border-slate-900">
                  3
                </span>
              </div>
              
              <button 
                onClick={() => setOpen(!open)} 
                className="lg:hidden p-2 text-slate-900 dark:text-white"
              >
                {open ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden lg:flex items-center gap-2 bg-primary text-white font-bold py-2.5 px-6 rounded-full text-xs shadow-lg shadow-primary/25"
            >
              Order Now <ArrowUpRight size={16} />
            </motion.button>
          </div>
        </nav>
      </Container>

      {/* Mobile Drawer (Framer Motion Enhanced) */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 w-full sm:w-80 h-screen bg-white/95 dark:bg-slate-950/95 backdrop-blur-2xl shadow-2xl z-40 p-6 flex flex-col"
          >
            <div className="flex justify-end">
               <button onClick={() => setOpen(false)} className="p-2 bg-slate-200 dark:bg-white/10 rounded-full">
                 <X size={24} />
               </button>
            </div>
            <ul className="flex flex-col gap-6">
              {filteredLinks.map((link) => (
                <motion.li 
                  key={link.path} 
                  whileHover={{ x: 10 }}
                  onClick={() => setOpen(false)}
                >
                  <Link
                    href={link.path}
                    className={` ${
                      pathname === link.path ? "text-primary" : "text-slate-800 dark:text-slate-200"
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;


