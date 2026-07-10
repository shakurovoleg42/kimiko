"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCart } from "./CartContext";
import { CartSidebar } from "./CartSidebar";
import { CheckoutModal } from "./CheckoutModal";
import { ShoppingCart, Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  const pathname = usePathname();
  const { totalItems, isCheckoutOpen, setCheckoutOpen } = useCart();
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isCartOpen, setCartOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Главная" },
    { href: "/menu/", label: "Меню" },
    { href: "/promos/", label: "Акции и Комбо" },
    { href: "/contacts/", label: "Контакты" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-pink-100 bg-white/90 backdrop-blur-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border border-pink-100 group-hover:scale-105 transition-transform duration-300">
              <Image
                src="/kimiko-assets/logo.jpg"
                alt="KIMIKO logo"
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-widest text-slate-800 font-sans leading-none">
                KIMIKO
              </span>
              <span className="text-[9px] font-bold tracking-widest text-primary uppercase mt-1">
                Sushi & Rolls
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-8" aria-label="Разделы сайта">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`text-sm font-semibold tracking-wide transition-colors relative py-2 ${
                      isActive(link.href)
                        ? "text-primary font-bold"
                        : "text-slate-600 hover:text-primary"
                    }`}
                  >
                    {link.label}
                    {isActive(link.href) && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Cart & Actions */}
          <div className="flex items-center gap-4">
            <a
              href="tel:+998973451300"
              className="hidden lg:flex items-center gap-2 text-xs font-bold text-slate-700 bg-slate-50 border border-slate-100 px-3 py-2 rounded-xl hover:text-primary hover:border-pink-200 transition-all"
            >
              <Phone className="w-3.5 h-3.5 text-primary" />
              <span>+99897 345 13 00</span>
            </a>

            <Button
              onClick={() => setCartOpen(true)}
              variant="outline"
              className="relative border-pink-100 hover:border-primary/30 hover:bg-pink-50/50 rounded-xl h-10 w-10 flex items-center justify-center p-0 text-slate-700 hover:text-primary transition-all active:scale-95"
              aria-label={`Открыть корзину. Товаров: ${totalItems}`}
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white shadow-md animate-pulse">
                  {totalItems}
                </span>
              )}
            </Button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-xl border border-slate-100 hover:bg-slate-50 text-slate-700 transition-colors"
              aria-label="Открыть меню"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-pink-50 bg-white animate-in slide-in-from-top duration-200">
            <nav className="container mx-auto px-4 py-4">
              <ul className="flex flex-col gap-4" aria-label="Мобильные разделы сайта">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block text-sm font-semibold py-2 rounded-lg px-3 transition-colors ${
                        isActive(link.href)
                          ? "bg-pink-50 text-primary font-bold"
                          : "text-slate-600 hover:bg-slate-50 hover:text-primary"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li className="pt-2 border-t border-slate-100">
                  <a
                    href="tel:+998973451300"
                    className="flex items-center gap-2 text-sm font-semibold text-slate-700 px-3 py-2 rounded-lg hover:bg-slate-50 hover:text-primary transition-colors"
                  >
                    <Phone className="w-4 h-4 text-primary" />
                    <span>Позвонить: +99897 345 13 00</span>
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        )}
      </header>

      {/* Cart Sidebar */}
      <CartSidebar isOpen={isCartOpen} onClose={() => setCartOpen(false)} />

      {/* Checkout Modal */}
      <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setCheckoutOpen(false)} />
    </>
  );
}
