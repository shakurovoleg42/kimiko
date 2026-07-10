"use client";

import React from "react";
import { PRODUCTS } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { Gift, Percent, Flame, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function PromosPage() {
  // Filters combos only
  const combos = PRODUCTS.filter((product) => product.category === "combos");

  const promoCards = [
    {
      title: "Скидка 10% на самовывоз",
      description: "Оформите заказ на самовывоз и заберите его самостоятельно с нашей точки Чиланзар 1, дом 23. Получите скидку 10% на всю сумму заказа!",
      icon: Percent,
      color: "bg-amber-500",
      badge: "Постоянно",
    },
    {
      title: "Ролл в подарок при первом заказе",
      description: "Заказываете у нас впервые? Оформите заказ через Telegram на сумму от 150 000 сум и получите фирменный Горячий Темпура ролл в подарок к заказу!",
      icon: Gift,
      color: "bg-pink-500",
      badge: "Новичкам",
    },
    {
      title: "Сет недели со скидкой",
      description: "Каждую неделю мы выбираем один из наших комбо-наборов и дарим на него эксклюзивную цену! Следите за обновлениями в нашем Telegram-канале.",
      icon: Flame,
      color: "bg-rose-600",
      badge: "Каждую неделю",
    },
  ];

  return (
    <div className="py-12 bg-slate-50/30 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-pink-100/80 border border-primary/20 px-3.5 py-1 rounded-full text-xs font-bold text-primary uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Выгодные предложения
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-800 tracking-tight">
            Акции и Комбо-наборы
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm">
            Заказывайте наборы роллов со скидкой до 20%! Больше порция — меньше цена.
          </p>
        </div>

        {/* Promos Banner Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {promoCards.map((promo, idx) => {
            const IconComponent = promo.icon;
            return (
              <motion.div
                key={promo.title}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white rounded-2xl p-6 border border-pink-100 hover:border-primary/20 shadow-xs hover:shadow-xl transition-all duration-300 relative overflow-hidden group flex flex-col justify-between min-h-[220px]"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-pink-50 rounded-full blur-2xl group-hover:bg-pink-100 transition-colors -z-10" />
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-xl ${promo.color} text-white flex items-center justify-center`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full">
                      {promo.badge}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-slate-800">{promo.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">{promo.description}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Combos Grid */}
        <div className="space-y-8">
          <div className="border-l-4 border-primary pl-4">
            <h2 className="text-xl sm:text-2xl font-black text-slate-800">Наши сытные Комбо</h2>
            <p className="text-slate-500 text-xs mt-1">Идеально сбалансированные наборы для компании друзей или уютного ужина</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {combos.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
