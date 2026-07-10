"use client";

import React, { useState } from "react";
import { PRODUCTS } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { Search, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function MenuPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<"all" | "rolls" | "combos">("all");

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="py-12 bg-slate-50/30 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Page Title */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-pink-100/80 border border-primary/20 px-3.5 py-1 rounded-full text-xs font-bold text-primary uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Выбирайте лучшее
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-800 tracking-tight">
            Меню KIMIKO
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm">
            Выберите ваши любимые роллы, суши или выгодные сеты. Сделайте заказ прямо в Telegram!
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col md:flex-row gap-6 justify-between items-center bg-white p-4 rounded-2xl border border-pink-100 shadow-sm">
          {/* Category Tabs */}
          <div className="flex bg-slate-50 p-1.5 rounded-xl w-full md:w-auto">
            <button
              onClick={() => setActiveCategory("all")}
              className={`flex-1 md:flex-initial text-xs font-bold px-6 py-2.5 rounded-lg transition-all cursor-pointer ${
                activeCategory === "all"
                  ? "bg-white text-primary shadow-xs"
                  : "text-slate-500 hover:text-primary"
              }`}
            >
              Все блюда
            </button>
            <button
              onClick={() => setActiveCategory("rolls")}
              className={`flex-1 md:flex-initial text-xs font-bold px-6 py-2.5 rounded-lg transition-all cursor-pointer ${
                activeCategory === "rolls"
                  ? "bg-white text-primary shadow-xs"
                  : "text-slate-500 hover:text-primary"
              }`}
            >
              Роллы
            </button>
            <button
              onClick={() => setActiveCategory("combos")}
              className={`flex-1 md:flex-initial text-xs font-bold px-6 py-2.5 rounded-lg transition-all cursor-pointer ${
                activeCategory === "combos"
                  ? "bg-white text-primary shadow-xs"
                  : "text-slate-500 hover:text-primary"
              }`}
            >
              Сеты & Комбо
            </button>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Поиск роллов..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs bg-slate-50 text-slate-800 transition-all"
            />
          </div>
        </div>

        {/* Products Grid */}
        <AnimatePresence mode="popLayout">
          {filteredProducts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-20 space-y-4"
            >
              <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-700">Ничего не найдено</h3>
              <p className="text-slate-500 text-sm">
                Попробуйте изменить поисковый запрос или сбросить фильтры
              </p>
            </motion.div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            >
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
