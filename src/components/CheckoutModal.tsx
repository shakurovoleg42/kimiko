"use client";

import React, { useState, useEffect } from "react";
import { useCart } from "./CartContext";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Send, PhoneCall, Check } from "lucide-react";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CheckoutModal({ isOpen, onClose }: CheckoutModalProps) {
  const { items, totalPrice, totalItems, checkout } = useCart();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error" | null; message: string }>({
    type: null,
    message: "",
  });

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    comment: "",
  });

  // Load cached user data from localStorage for lightning-fast subsequent checkouts
  useEffect(() => {
    if (isOpen && typeof window !== "undefined") {
      const cachedName = localStorage.getItem("kimiko-user-name") || "";
      const cachedPhone = localStorage.getItem("kimiko-user-phone") || "";
      const cachedAddress = localStorage.getItem("kimiko-user-address") || "";
      
      const frame = requestAnimationFrame(() => {
        setFormData((prev) => ({
          ...prev,
          name: cachedName,
          phone: cachedPhone,
          address: cachedAddress,
        }));
        // Reset status on open
        setStatus({ type: null, message: "" });
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const saveUserToLocalStorage = () => {
    if (typeof window !== "undefined") {
      localStorage.setItem("kimiko-user-name", formData.name);
      localStorage.setItem("kimiko-user-phone", formData.phone);
      localStorage.setItem("kimiko-user-address", formData.address);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      setStatus({
        type: "error",
        message: "Пожалуйста, заполните имя и номер телефона.",
      });
      return;
    }

    setLoading(true);
    setStatus({ type: null, message: "" });

    const result = await checkout(formData);

    setLoading(false);
    if (result.success) {
      setStatus({
        type: "success",
        message: "Ваш заказ успешно оформлен и отправлен! Наш оператор свяжется с вами в течение 10 минут.",
      });
      saveUserToLocalStorage();
      setFormData((prev) => ({ ...prev, comment: "" }));
    } else {
      setStatus({
        type: "error",
        message: result.message || "Не удалось отправить заказ. Попробуйте оформить заказ напрямую.",
      });
    }
  };

  // Manual fallback via direct telegram link
  const handleDirectTelegram = () => {
    saveUserToLocalStorage();

    let orderText = `🍣 *Новый заказ в KIMIKO* 🍣\n\n`;
    orderText += `👤 *Имя:* ${formData.name || "Не указано"}\n`;
    orderText += `📞 *Телефон:* ${formData.phone || "Не указан"}\n`;
    if (formData.address) orderText += `📍 *Адрес:* ${formData.address}\n`;
    if (formData.comment) orderText += `💬 *Комментарий:* ${formData.comment}\n`;
    orderText += `\n🛒 *Состав заказа:*\n`;
    items.forEach((item, idx) => {
      orderText += `${idx + 1}. *${item.name}* ${item.variation ? `(${item.variation})` : ""} - ${item.quantity} шт. x ${item.price} сум\n`;
    });
    orderText += `\n💰 *Итого:* ${totalPrice} сум`;

    // Encode text and open Telegram link
    const encodedText = encodeURIComponent(orderText);
    window.open(`https://t.me/Sellkon?text=${encodedText}`, "_blank", "noopener,noreferrer,nofollow");
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md bg-white border-none shadow-2xl">
        {/* Mobile drawer handle pill */}
        <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto -mt-1 mb-1 sm:hidden flex-shrink-0" />

        <DialogHeader className="space-y-1">
          <div className="flex items-center gap-2 text-primary">
            <ShoppingBag className="w-5 h-5 flex-shrink-0" />
            <DialogTitle className="text-xl font-bold font-sans">Оформление заказа</DialogTitle>
          </div>
          <DialogDescription className="text-slate-500 text-xs leading-normal">
            Заполните данные ниже, и ваш заказ мгновенно отправится нашему оператору в Telegram!
          </DialogDescription>
        </DialogHeader>

        {status.type === "success" ? (
          <div className="py-6 text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 animate-bounce">
              <Check className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">Заказ отправлен!</h3>
            <p className="text-slate-600 text-sm max-w-xs mx-auto leading-relaxed">{status.message}</p>
            <Button
              className="w-full mt-4 bg-primary hover:bg-primary/95 text-white py-5 rounded-xl font-bold transition-all shadow-md active:scale-[0.98] cursor-pointer"
              onClick={onClose}
            >
              Отлично
            </Button>
          </div>
        ) : (
          <div className="space-y-4 mt-1">
            {status.type === "error" && (
              <div className="p-3 bg-rose-50 text-rose-600 text-xs rounded-lg font-medium">
                {status.message}
              </div>
            )}

            {/* Compact visual order summary */}
            {items.length > 0 && (
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 space-y-2">
                <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  <span>Ваш заказ</span>
                  <span>{totalItems} шт.</span>
                </div>
                <div className="max-h-24 overflow-y-auto space-y-2 pr-1 divide-y divide-slate-200/50 scrollbar-thin">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between items-start text-xs pt-2 first:pt-0">
                      <div className="min-w-0 pr-2">
                        <div className="font-bold text-slate-700 truncate">{item.name}</div>
                        {item.variation && (
                          <div className="text-[10px] text-primary/80 font-semibold">{item.variation}</div>
                        )}
                      </div>
                      <div className="flex-shrink-0 text-slate-500 font-medium">
                        {item.quantity} × {item.price.toLocaleString("ru-RU")} сум
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="space-y-1">
                <label htmlFor="name" className="text-xs font-semibold text-slate-600">Ваше имя *</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Иван"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="phone" className="text-xs font-semibold text-slate-600">Номер телефона *</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="+99890 123 45 67"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="address" className="text-xs font-semibold text-slate-600">Адрес доставки (необязательно)</label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  autoComplete="street-address"
                  placeholder="Улица, дом, квартира"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="comment" className="text-xs font-semibold text-slate-600">Комментарий к заказу (необязательно)</label>
                <textarea
                  id="comment"
                  name="comment"
                  rows={2}
                  placeholder="Например: Побольше имбиря, без васаби"
                  value={formData.comment}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm resize-none"
                />
              </div>

              <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-500">Сумма заказа:</span>
                <span className="text-lg font-bold text-primary font-sans">
                  {totalPrice.toLocaleString("ru-RU")} сум
                </span>
              </div>

              <div className="space-y-2 pt-1.5">
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary hover:bg-primary/95 text-white py-5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-md shadow-primary/10 disabled:opacity-50 active:scale-[0.98] cursor-pointer"
                >
                  {loading ? "Отправка..." : "Отправить заказ"}
                  <Send className="w-4 h-4" />
                </Button>

                <Button
                  type="button"
                  onClick={handleDirectTelegram}
                  variant="outline"
                  className="w-full border border-emerald-500 text-emerald-600 hover:bg-emerald-50 py-5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
                >
                  Написать в Telegram напрямую
                  <PhoneCall className="w-4 h-4" />
                </Button>
              </div>
            </form>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
