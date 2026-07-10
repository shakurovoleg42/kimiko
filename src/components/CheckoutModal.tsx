"use client";

import React, { useState } from "react";
import { useCart } from "./CartContext";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Send, PhoneCall } from "lucide-react";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CheckoutModal({ isOpen, onClose }: CheckoutModalProps) {
  const { items, totalPrice, checkout } = useCart();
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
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
      setFormData({ name: "", phone: "", address: "", comment: "" });
    } else {
      setStatus({
        type: "error",
        message: result.message || "Не удалось отправить заказ. Попробуйте оформить заказ напрямую.",
      });
    }
  };

  // Manual fallback via direct telegram link
  const handleDirectTelegram = () => {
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
    // The username for direct order could be Sellkon (Oleg) or a placeholder
    const encodedText = encodeURIComponent(orderText);
    window.open(`https://t.me/Sellkon?text=${encodedText}`, "_blank", "noopener,noreferrer,nofollow");
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md p-6 bg-white rounded-xl shadow-2xl border-none">
        <DialogHeader className="space-y-2">
          <div className="flex items-center gap-2 text-primary">
            <ShoppingBag className="w-5 h-5" />
            <DialogTitle className="text-xl font-bold font-sans">Оформление заказа</DialogTitle>
          </div>
          <DialogDescription className="text-muted-foreground text-xs leading-relaxed">
            Заполните данные ниже, и ваш заказ мгновенно отправится нашему оператору в Telegram!
          </DialogDescription>
        </DialogHeader>

        {status.type === "success" ? (
          <div className="py-6 text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 animate-bounce">
              <Send className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">Заказ отправлен!</h3>
            <p className="text-slate-600 text-sm">{status.message}</p>
            <Button
              className="w-full mt-4 bg-primary hover:bg-primary/95 text-white py-5 rounded-xl font-bold transition-all shadow-md active:scale-[0.98]"
              onClick={onClose}
            >
              Отлично
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 mt-2">
            {status.type === "error" && (
              <div className="p-3 bg-rose-50 text-rose-600 text-xs rounded-lg font-medium">
                {status.message}
              </div>
            )}

            <div className="space-y-1">
              <label htmlFor="name" className="text-xs font-semibold text-slate-600">Ваше имя *</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Иван"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="phone" className="text-xs font-semibold text-slate-600">Номер телефона *</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                placeholder="+99890 123 45 67"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="address" className="text-xs font-semibold text-slate-600">Адрес доставки (необязательно)</label>
              <input
                id="address"
                name="address"
                type="text"
                placeholder="Улица, дом, квартира"
                value={formData.address}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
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
                className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm resize-none"
              />
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-500">Сумма заказа:</span>
              <span className="text-lg font-bold text-primary font-sans">
                {totalPrice.toLocaleString("ru-RU")} сум
              </span>
            </div>

            <div className="space-y-2 pt-2">
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-primary hover:bg-primary/95 text-white py-5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-md shadow-primary/20 disabled:opacity-50 active:scale-[0.98]"
              >
                {loading ? "Отправка..." : "Отправить заказ"}
                <Send className="w-4 h-4" />
              </Button>

              <Button
                type="button"
                onClick={handleDirectTelegram}
                variant="outline"
                className="w-full border border-emerald-500 text-emerald-600 hover:bg-emerald-50 py-5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
              >
                Написать в Telegram напрямую
                <PhoneCall className="w-4 h-4" />
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
