"use client";

import React from "react";
import { useCart } from "./CartContext";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Trash2, Plus, Minus, ShoppingCart, ArrowRight } from "lucide-react";
import Image from "next/image";

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  const { items, updateQuantity, removeFromCart, totalPrice, totalItems, setCheckoutOpen } =
    useCart();

  const handleCheckoutClick = () => {
    onClose();
    setCheckoutOpen(true);
  };

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent className="flex flex-col h-full bg-white shadow-2xl w-full sm:max-w-md p-0 border-none">
        <SheetHeader className="p-6 border-b border-slate-100 flex-shrink-0">
          <div className="flex items-center gap-2 text-primary">
            <ShoppingCart className="w-5 h-5" />
            <SheetTitle className="text-xl font-bold font-sans">Ваша Корзина</SheetTitle>
          </div>
          <SheetDescription className="text-xs text-slate-500">
            {totalItems > 0
              ? `У вас в корзине ${totalItems} блюд(а)`
              : "Корзина пока пуста. Добавьте вкусных роллов из меню!"}
          </SheetDescription>
        </SheetHeader>

        {/* Cart items list */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
              <div className="w-20 h-20 rounded-full bg-pink-50 flex items-center justify-center text-primary">
                <ShoppingCart className="w-10 h-10" />
              </div>
              <p className="text-slate-500 font-medium text-sm">Ничего не выбрано</p>
              <Button
                onClick={onClose}
                className="bg-primary/10 text-primary hover:bg-primary/20 font-bold px-6 py-2 rounded-lg"
              >
                Вернуться к меню
              </Button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 bg-slate-50 p-3 rounded-xl border border-slate-100 transition-all hover:shadow-sm"
              >
                <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-slate-200">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-slate-800 leading-tight break-words">{item.name}</h4>
                  {item.variation && (
                    <span className="inline-block text-[10px] bg-pink-100 text-primary font-semibold px-2 py-0.5 rounded-full mt-0.5">
                      {item.variation}
                    </span>
                  )}
                  <div className="text-xs font-bold text-slate-700 mt-1">
                    {(item.price * item.quantity).toLocaleString("ru-RU")} сум
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-slate-400 hover:text-rose-500 p-1 transition-colors"
                    aria-label="Удалить товар"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="flex items-center bg-white border border-slate-200 rounded-lg overflow-hidden shadow-xs">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-1 hover:bg-slate-100 text-slate-600 transition-colors"
                      aria-label="Уменьшить количество"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-2 text-xs font-bold text-slate-800 min-w-[20px] text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-1 hover:bg-slate-100 text-slate-600 transition-colors"
                      aria-label="Увеличить количество"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer with summary and button */}
        {items.length > 0 && (
          <SheetFooter className="p-6 border-t border-slate-100 flex-shrink-0 bg-slate-50/50">
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between text-base font-bold text-slate-800">
                <span>Итого:</span>
                <span className="font-sans text-primary">
                  {totalPrice.toLocaleString("ru-RU")} сум
                </span>
              </div>
              <Button
                onClick={handleCheckoutClick}
                className="w-full bg-primary hover:bg-primary/95 text-white py-6 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-md active:scale-[0.98]"
              >
                Оформить заказ
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
