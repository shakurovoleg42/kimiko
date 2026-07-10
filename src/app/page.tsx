"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { PRODUCTS } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Phone, Clock, Compass, Award, ShieldAlert, Sparkles, Send } from "lucide-react";

export default function Home() {
  // Show popular items on home page (first 4 items)
  const popularProducts = PRODUCTS.slice(0, 4);

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-pink-50/40 via-white to-pink-50/20 py-20 lg:py-28 border-b border-slate-100/85">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 bg-pink-100/80 border border-primary/20 px-4 py-1.5 rounded-full text-xs font-bold text-primary uppercase tracking-wider animate-pulse">
              <Sparkles className="w-3.5 h-3.5" />
              Открытие нового сезона вкуса
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-800 tracking-tight leading-tight">
              Истинный вкус японских традиций в <span className="text-primary relative inline-block">
                KIMIKO
                <span className="absolute bottom-1 left-0 right-0 h-2 bg-primary/10 -z-10 rounded-full" />
              </span>
            </h1>
            
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
              Свежайшие суши и роллы с доставкой прямо к вашему столу в Ахангаране. Почувствуйте гармонию вкуса в каждом кусочке.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <Link
                href="/menu/"
                className="w-full sm:w-auto text-center bg-primary hover:bg-primary/95 text-white font-bold px-8 py-4 rounded-2xl shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all hover:scale-[1.02] active:scale-98 flex items-center justify-center gap-2"
              >
                <span>Перейти к меню</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              
              <a
                href="https://t.me/Sellkon"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="w-full sm:w-auto text-center bg-slate-900 hover:bg-slate-850 text-white font-bold px-8 py-4 rounded-2xl shadow-md transition-all hover:scale-[1.02] active:scale-98 flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 fill-white" />
                <span>Заказать в Telegram</span>
              </a>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative w-full aspect-square max-w-lg mx-auto lg:max-w-none"
          >
            {/* Sakura flower floating design (decorative) */}
            <div className="absolute -top-6 -left-6 w-16 h-16 bg-pink-100 rounded-full blur-2xl opacity-70 -z-10" />
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-pink-200 rounded-full blur-3xl opacity-50 -z-10" />
            
            <div className="relative w-full h-full rounded-[32px] md:rounded-[40px] overflow-hidden border-8 border-white shadow-2xl">
              <Image
                src="/kimiko-assets/philadelphia.jpg"
                alt="Изысканные роллы Филадельфия Классик"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-3xl font-black text-slate-800 tracking-tight">
              Наши главные секреты вкуса
            </h2>
            <p className="text-slate-500 text-sm">
              Мы относимся к приготовлению японских блюд как к высокому искусству
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="p-8 rounded-[32px] border border-slate-100 hover:border-primary/10 bg-slate-50/40 hover:bg-white hover:shadow-[0_20px_50px_rgba(224,96,126,0.08)] hover:-translate-y-1 transition-all duration-500 space-y-4 text-center group"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-pink-50 text-primary group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <Award className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-800">Премиум ингредиенты</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Мы закупаем только охлажденный лосось, спелые плоды авокадо и оригинальные японские соусы для раскрытия вкуса.
              </p>
            </motion.div>

            {/* Feature 2 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="p-8 rounded-[32px] border border-slate-100 hover:border-primary/10 bg-slate-50/40 hover:bg-white hover:shadow-[0_20px_50px_rgba(224,96,126,0.08)] hover:-translate-y-1 transition-all duration-500 space-y-4 text-center group"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-pink-50 text-primary group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <Compass className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-800">Мастера своего дела</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Наши суши-повара имеют многолетний опыт работы и неукоснительно следуют традиционным рецептурам нарезки и скручивания.
              </p>
            </motion.div>

            {/* Feature 3 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="p-8 rounded-[32px] border border-slate-100 hover:border-primary/10 bg-slate-50/40 hover:bg-white hover:shadow-[0_20px_50px_rgba(224,96,126,0.08)] hover:-translate-y-1 transition-all duration-500 space-y-4 text-center group"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-pink-50 text-primary group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <ShieldAlert className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-800">Контроль свежести</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Все блюда готовятся исключительно под конкретный заказ перед самой доставкой. Никаких заготовок и вчерашней еды.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Popular Menu Preview */}
      <section className="py-20 bg-pink-50/30 border-y border-pink-100/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-12">
            <div className="space-y-2 text-center sm:text-left">
              <h2 className="text-3xl font-black text-slate-800 tracking-tight">Популярное в меню</h2>
              <p className="text-slate-500 text-xs sm:text-sm">Попробуйте наши самые востребованные роллы и наборы</p>
            </div>
            <Link
              href="/menu/"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-primary/80 transition-colors group"
            >
              <span>Смотреть всё меню</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {popularProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Info & Map Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Info */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl font-black text-slate-800 tracking-tight">Где мы находимся?</h2>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Посетите наш уютный суши-бар или оформите самовывоз. Мы всегда рады видеть наших гостей!
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-pink-50 text-primary flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">Адрес</h4>
                    <span className="text-slate-600 text-xs block mt-1 leading-relaxed">
                      г. Ахангаран, 1-й квартал, дом 23 (сзади здания «Лакомки»)
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-pink-50 text-primary flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">Контактные номера телефона</h4>
                    <div className="mt-1 flex flex-col gap-1">
                      <a href="tel:+998973451300" className="text-primary hover:underline font-semibold text-xs block">
                        +99897 345 13 00
                      </a>
                      <a href="tel:+998909755218" className="text-primary hover:underline font-semibold text-xs block">
                        +99890 975 52 18
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-pink-50 text-primary flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">Время работы</h4>
                    <span className="text-slate-600 text-xs block mt-1">
                      Каждый день с 11:00 до 23:00 без выходных
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Frame */}
            <div className="lg:col-span-7 w-full h-[420px] rounded-[32px] overflow-hidden border border-slate-100 shadow-xl bg-slate-50 relative">
              <iframe
                src="https://yandex.ru/map-widget/v1/?ll=69.6358%2C40.9069&z=16&text=%D0%A3%D0%B7%D0%B1%D0%B5%D0%BA%D0%B8%D1%81%D1%82%D0%B0%D0%BD%2C%20%D0%B3%D0%BE%D1%80%D0%BE%D0%B4%20%D0%90%D1%85%D0%B0%D0%BD%D0%B3%D0%B0%D1%80%D0%B0%D0%BD%2C%201-%D0%B9%20%D0%BA%D0%B2%D0%B0%D1%80%D1%82%D0%B0%D0%BB%2C%20%D0%B4%D0%BE%D0%BC%2023"
                width="100%"
                height="100%"
                frameBorder="0"
                allowFullScreen={true}
                className="absolute inset-0"
                style={{ border: 0 }}
                title="Yandex Map showing KIMIKO location at Ahangaran 1"
              ></iframe>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
