"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface CartItem {
  id: string; // e.g. "california-crab"
  productId: string; // e.g. "california"
  name: string;
  price: number;
  variation?: string; // e.g. "с Крабом", "с Лососем"
  quantity: number;
  image: string;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  isCheckoutOpen: boolean;
  setCheckoutOpen: (open: boolean) => void;
  checkout: (checkoutData: { name: string; phone: string; address?: string; comment?: string }) => Promise<{ success: boolean; message: string }>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCheckoutOpen, setCheckoutOpen] = useState(false);

  // Load from sessionStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = sessionStorage.getItem("kimiko-cart");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          const frame = requestAnimationFrame(() => {
            setItems(parsed);
          });
          return () => cancelAnimationFrame(frame);
        } catch (e) {
          console.error("Error parsing cart", e);
        }
      }
    }
  }, []);

  // Save to sessionStorage
  const saveCart = (newItems: CartItem[]) => {
    setItems(newItems);
    if (typeof window !== "undefined") {
      sessionStorage.setItem("kimiko-cart", JSON.stringify(newItems));
    }
  };

  const addToCart = (newItem: Omit<CartItem, "quantity">) => {
    const existingIndex = items.findIndex((item) => item.id === newItem.id);
    if (existingIndex > -1) {
      const updated = [...items];
      updated[existingIndex].quantity += 1;
      saveCart(updated);
    } else {
      saveCart([...items, { ...newItem, quantity: 1 }]);
    }
  };

  const removeFromCart = (id: string) => {
    const updated = items.filter((item) => item.id !== id);
    saveCart(updated);
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    const updated = items.map((item) =>
      item.id === id ? { ...item, quantity } : item
    );
    saveCart(updated);
  };

  const clearCart = () => {
    saveCart([]);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const checkout = async (checkoutData: {
    name: string;
    phone: string;
    address?: string;
    comment?: string;
  }) => {
    try {
      // Format the order details into a single message
      let orderDetails = `🍣 *Новый заказ в KIMIKO* 🍣\n\n`;
      orderDetails += `👤 *Имя:* ${checkoutData.name}\n`;
      orderDetails += `📞 *Телефон:* ${checkoutData.phone}\n`;
      if (checkoutData.address) {
        orderDetails += `📍 *Адрес:* ${checkoutData.address}\n`;
      }
      if (checkoutData.comment) {
        orderDetails += `💬 *Комментарий:* ${checkoutData.comment}\n`;
      }
      
      orderDetails += `\n🛒 *Состав заказа:*\n`;
      items.forEach((item, idx) => {
        const variationStr = item.variation ? ` (${item.variation})` : "";
        orderDetails += `${idx + 1}. *${item.name}*${variationStr} - ${item.quantity} шт. x ${item.price.toLocaleString("ru-RU")} сум\n`;
      });
      
      orderDetails += `\n💰 *Итого к оплате:* ${totalPrice.toLocaleString("ru-RU")} сум`;

      const apiUrl = process.env.NEXT_PUBLIC_TELEGRAM_API_URL || "http://localhost:3000/api/telegram";

      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: checkoutData.name,
          email: checkoutData.phone,
          message: orderDetails,
        }),
      });

      if (!response.ok) {
        console.error("API response error status:", response.status);
        return {
          success: false,
          message: `Ошибка сервера (${response.status}). Пожалуйста, попробуйте написать напрямую в Telegram.`,
        };
      }

      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        console.error("API response is not JSON:", contentType);
        return {
          success: false,
          message: "Некорректный ответ от сервера. Пожалуйста, оформите заказ напрямую через Telegram.",
        };
      }

      const data = await response.json();
      if (data.success) {
        clearCart();
        return { success: true, message: data.message };
      } else {
        return { success: false, message: data.message || "Ошибка при отправке заказа." };
      }
    } catch (error) {
      console.error("Checkout error:", error);
      return {
        success: false,
        message: "Не удалось отправить автоматически (сетевая ошибка). Пожалуйста, оформите заказ напрямую в Telegram!",
      };
    }
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        isCheckoutOpen,
        setCheckoutOpen,
        checkout,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
