"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, MapPin, Clock, Send, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-slate-900 text-slate-300 border-t-4 border-primary">
      {/* Upper part */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border border-slate-700 bg-white p-0.5">
                <Image
                  src="/kimiko-assets/logo.jpg"
                  alt="KIMIKO logo"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-widest text-white font-sans leading-none">
                  KIMIKO
                </span>
                <span className="text-[9px] font-bold tracking-widest text-primary uppercase mt-1">
                  Sushi & Rolls
                </span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed pt-2">
              Изысканные японские роллы и суши, приготовленные по авторским рецептам из свежайших ингредиентов. Подарите себе праздник вкуса!
            </p>
            <div className="pt-2">
              <a
                href="https://t.me/Sellkon"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary/95 text-white font-bold text-sm px-6 py-3 rounded-xl transition-all shadow-lg shadow-primary/20 hover:shadow-primary/30 hover:scale-[1.02] active:scale-95"
              >
                <Send className="w-4 h-4 fill-white" />
                <span>Заказать в Telegram</span>
              </a>
            </div>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-base tracking-wider border-l-2 border-primary pl-3">
              Разделы
            </h3>
            <ul className="space-y-2.5 text-sm" aria-label="Служебное меню футера">
              <li>
                <Link href="/" className="hover:text-primary transition-colors block py-0.5">
                  Главная
                </Link>
              </li>
              <li>
                <Link href="/menu/" className="hover:text-primary transition-colors block py-0.5">
                  Меню суши и роллов
                </Link>
              </li>
              <li>
                <Link href="/promos/" className="hover:text-primary transition-colors block py-0.5">
                  Акции и Комбо-наборы
                </Link>
              </li>
              <li>
                <Link href="/contacts/" className="hover:text-primary transition-colors block py-0.5">
                  Адрес и Доставка
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacts */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-base tracking-wider border-l-2 border-primary pl-3">
              Контакты
            </h3>
            <ul className="space-y-3.5 text-sm" aria-label="Контактные данные">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1.5">
                  <a
                    href="tel:+998973451300"
                    title="Позвонить оператору KIMIKO"
                    className="hover:text-primary font-bold text-white transition-colors block"
                  >
                    +99897 345 13 00
                  </a>
                  <a
                    href="tel:+998909755218"
                    title="Позвонить на резервную линию KIMIKO"
                    className="hover:text-primary font-bold text-white transition-colors block"
                  >
                    +99890 975 52 18
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-slate-300 leading-relaxed">
                  Чиланзар, 1-й квартал, дом 23 (сзади здания «Лакомки»), г. Ташкент
                </span>
              </li>
            </ul>
          </div>

          {/* Opening hours & Map */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-base tracking-wider border-l-2 border-primary pl-3">
              Режим работы
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary shrink-0" />
                <span className="text-slate-300">Ежедневно: с 11:00 до 23:00</span>
              </li>
              <li className="pt-2">
                <div className="rounded-xl overflow-hidden border border-slate-700 h-28 bg-slate-800 flex items-center justify-center text-center p-3 relative group">
                  {/* Subtle placeholder look with link */}
                  <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/10 transition-colors z-10" />
                  <div className="z-20">
                    <span className="text-xs font-bold text-white block">Сзади здания Лакомки</span>
                    <Link
                      href="/contacts/"
                      className="text-[10px] text-primary hover:underline font-bold mt-1 inline-block"
                    >
                      Посмотреть интерактивную карту →
                    </Link>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Lower part */}
      <div className="border-t border-slate-800 py-6 bg-slate-950/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>&copy; {new Date().getFullYear()} KIMIKO. Все права защищены. ООО «KIMIKO SUSHI».</span>
          </div>
          <div className="flex gap-4">
            <a href="mailto:support@sellkon.uz" className="hover:text-primary transition-colors">
              support@sellkon.uz
            </a>
            <span className="text-slate-700">|</span>
            <span className="text-slate-600">Разработка: Sellkon</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
