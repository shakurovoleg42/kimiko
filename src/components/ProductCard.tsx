"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Product } from "@/lib/data";
import { useCart } from "./CartContext";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [selectedVariation, setSelectedVariation] = useState<number>(0);
  const [added, setAdded] = useState(false);

  // Compute active price
  const price = product.variations
    ? product.variations[selectedVariation].price
    : product.basePrice;

  const handleAddToCart = () => {
    const variationName = product.variations
      ? product.variations[selectedVariation].name
      : undefined;

    const id = product.variations
      ? `${product.id}-${product.variations[selectedVariation].name.toLowerCase()}`
      : product.id;

    addToCart({
      id,
      productId: product.id,
      name: product.name,
      price,
      variation: variationName,
      image: product.image,
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col bg-white rounded-[24px] overflow-hidden border border-slate-100 shadow-[0_4px_24px_rgba(0,0,0,0.02)] hover:shadow-[0_16px_36px_rgba(224,96,126,0.12)] hover:-translate-y-1 transition-all duration-300"
    >
      {/* Badge */}
      {product.badge && (
        <span className="absolute top-3 left-3 z-10 bg-primary text-white text-[9px] font-extrabold tracking-wider px-2.5 py-1 rounded-full uppercase shadow-md shadow-primary/10">
          {product.badge}
        </span>
      )}

      {/* Image container */}
      <div className="relative w-full aspect-video overflow-hidden bg-slate-50">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="flex-1 p-5 flex flex-col gap-3">
        <div>
          <h3 className="text-base font-black text-slate-800 tracking-tight group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed mt-1 min-h-[3.5rem] line-clamp-3">
            {product.description}
          </p>
        </div>

        {/* Variations selection */}
        {product.variations && product.variations.length > 0 && (
          <div className="space-y-1.5">
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
              Вариант ролла:
            </span>
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {product.variations.map((v, idx) => (
                <button
                  key={v.name}
                  type="button"
                  onClick={() => setSelectedVariation(idx)}
                  className={`text-[10px] font-extrabold px-3 py-1.5 rounded-full border transition-all cursor-pointer ${
                    selectedVariation === idx
                      ? "bg-primary text-white border-primary shadow-sm shadow-primary/10 scale-[1.02]"
                      : "bg-slate-50 border-slate-200/60 text-slate-500 hover:bg-slate-100 hover:text-slate-755"
                  }`}
                >
                  {v.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Price & Action */}
        <div className="mt-auto pt-3 border-t border-slate-100/80 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold leading-none">
              Цена
            </span>
            <span className="text-base font-black text-slate-800 font-sans mt-1">
              {price.toLocaleString("ru-RU")} сум
            </span>
          </div>

          <Button
            onClick={handleAddToCart}
            className={`rounded-full px-5 h-10 font-extrabold text-xs shadow-md transition-all hover:scale-[1.03] active:scale-95 cursor-pointer ${
              added
                ? "bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/10"
                : "bg-primary hover:bg-primary/95 text-white shadow-primary/15 hover:shadow-primary/30"
            }`}
          >
            <AnimatePresence mode="wait">
              {added ? (
                <motion.span
                  key="check"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  className="flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4 shrink-0" />
                  В корзине!
                </motion.span>
              ) : (
                <motion.span
                  key="cart"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  className="flex items-center gap-1.5"
                >
                  <ShoppingCart className="w-4 h-4 shrink-0" />
                  В корзину
                </motion.span>
              )}
            </AnimatePresence>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
