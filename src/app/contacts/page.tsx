"use client";

import React from "react";
import { MapPin, Phone, Clock, Send, ShieldAlert, Sparkles, Navigation } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactsPage() {
  return (
    <div className="py-12 bg-slate-50/30 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-pink-100/80 border border-primary/20 px-3.5 py-1 rounded-full text-xs font-bold text-primary uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Мы на связи
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-800 tracking-tight">
            Контакты и Доставка
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm">
            Адрес нашего суши-бара, контактные данные, интерактивная карта и условия доставки по Ахангарану.
          </p>
        </div>

        {/* Contacts details grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Details List */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-pink-100 shadow-sm space-y-6">
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-pink-100 text-primary flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">Адрес суши-бара</h4>
                  <span className="text-slate-600 text-xs block mt-1 leading-relaxed">
                    Республика Узбекистан, г. Ахангаран, 1-й квартал, дом 23 (сзади здания «Лакомки»)
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-pink-100 text-primary flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">Номера телефонов</h4>
                  <div className="mt-1 flex flex-col gap-1.5">
                    <a href="tel:+998973451300" title="Позвонить на номер +99897 345 13 00" className="text-primary hover:underline font-bold text-xs block">
                      +99897 345 13 00
                    </a>
                    <a href="tel:+998909755218" title="Позвонить на номер +99890 975 52 18" className="text-primary hover:underline font-bold text-xs block">
                      +99890 975 52 18
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-pink-100 text-primary flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">Часы работы</h4>
                  <span className="text-slate-600 text-xs block mt-1">
                    Ежедневно с 11:00 до 23:00 (без обеда и выходных)
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
                <a
                  href="https://t.me/Sellkon"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="w-full text-center bg-primary hover:bg-primary/95 text-white font-bold text-xs py-3.5 rounded-xl transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 fill-white" />
                  Написать напрямую в Telegram
                </a>
              </div>

            </div>

            {/* Delivery Terms */}
            <div className="bg-white p-6 rounded-2xl border border-pink-100 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-slate-800 font-bold text-sm">
                <Navigation className="w-4 h-4 text-primary" />
                <h3>Условия доставки</h3>
              </div>
              <ul className="space-y-2.5 text-xs text-slate-600 list-disc list-inside leading-relaxed">
                <li>Доставка осуществляется по всему городу Ахангаран.</li>
                <li><strong>Бесплатная доставка</strong> в радиусе 3-х км при заказе от 100 000 сум.</li>
                <li>В отдаленные районы города стоимость рассчитывается по тарифам службы Яндекс.Доставка.</li>
                <li>Время доставки: от 35 до 60 минут в зависимости от загруженности дорог.</li>
              </ul>
            </div>
          </div>

          {/* Interactive Map */}
          <div className="lg:col-span-7 bg-white p-4 rounded-2xl border border-pink-100 shadow-sm h-[400px] lg:h-auto min-h-[400px] relative overflow-hidden">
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
    </div>
  );
}
