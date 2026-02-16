"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Star, ShoppingCart } from "lucide-react";
import Container from "./shared/Container";
import { categories, productsData } from "@/lib/fakeData";
import Image from "next/image";

export default function OurProducts() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    let result = productsData.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    if (sortBy === "low") result.sort((a, b) => a.price - b.price);
    if (sortBy === "high") result.sort((a, b) => b.price - a.price);
    
    return result;
  }, [search, selectedCategory, sortBy]);

  return (
    <section id="products" className="py-20 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors">
      <Container>
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold">Our Products</h1>
          
          {/* Search Bar */}
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search organic food..."
              className="w-full pl-12 pr-4 py-3 rounded-2xl border-none bg-white dark:bg-slate-900 shadow-sm focus:ring-2 focus:ring-primary outline-none text-slate-700 dark:text-slate-200"
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Filter & Sort Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2 rounded-full text-lg font-medium transition-all ${
                  selectedCategory === cat 
                  ? "bg-primary text-white shadow-lg shadow-primary/30" 
                  : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <select 
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white dark:bg-slate-900 px-4 py-2 rounded-xl border-none shadow-sm text-sm font-semibold outline-none"
          >
            <option value="default">Sort By: Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>

        {/* Product Grid */}
        <motion.div 
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-5 shadow-sm hover:shadow-xl transition-shadow group border border-slate-100 dark:border-white/5"
              >
                {/* Image Holder */}
                <div className="relative aspect-square rounded-[2rem] overflow-hidden bg-slate-100 mb-6">
                  <Image
                    height={150}
                    width={250}
                    src={product.image} 
                    alt={product.name}
                    
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 dark:bg-black/30  transition-opacity duration-300" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 text-sm font-bold text-slate-800 shadow-sm">
                    <Star size={14} className="fill-yellow-400 text-yellow-400" /> {product.rating}
                  </div>
                </div>

                {/* Content */}
                <span className="text-xs font-bold text-primary uppercase tracking-widest">{product.category}</span>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mt-1 mb-4 line-clamp-1">{product.name}</h3>
                
                <div className="flex items-center justify-between mt-auto">
                  <div>
                    <span className="text-2xl font-black text-slate-900 dark:text-white">${product.price}</span>
                    <span className="text-slate-400 text-sm font-medium ml-1">/kg</span>
                  </div>
                  
                  <motion.button 
                    whileTap={{ scale: 0.9 }}
                    className="p-4 bg-slate-900 dark:bg-primary text-white rounded-2xl shadow-lg hover:bg-primary transition-colors"
                  >
                    <ShoppingCart size={20} />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* No Results State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold text-slate-400">No products found in this criteria.</h2>
          </div>
        )}
      </Container>
    </section>
  );
}