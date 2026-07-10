"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

interface ClientLayoutWrapperProps {
  children: React.ReactNode;
}

export function ClientLayoutWrapper({ children }: ClientLayoutWrapperProps) {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Fake loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 120);

    // Hide loader after loading completes (around 1.5 seconds)
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1600);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ 
              opacity: 0,
              scale: 1.05,
              filter: "blur(10px)",
              transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } 
            }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-slate-950 text-white select-none"
          >
            {/* Glowing background radial blur */}
            <div className="absolute w-[280px] h-[280px] md:w-[400px] md:h-[400px] bg-primary/20 rounded-full blur-[80px] md:blur-[120px] animate-pulse" />
            
            <div className="relative flex flex-col items-center space-y-8 z-10">
              {/* Pulsing logo with animated border */}
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 100, damping: 15 }}
                className="relative w-32 h-32 md:w-36 md:h-36 rounded-full p-1 bg-gradient-to-tr from-primary via-pink-500 to-rose-400 animate-spin-slow shadow-[0_0_30px_rgba(224,96,126,0.3)]"
              >
                <div className="w-full h-full rounded-full overflow-hidden bg-white p-0.5 relative">
                  <Image
                    src="/kimiko-assets/logo.jpg"
                    alt="KIMIKO Loading..."
                    fill
                    priority
                    sizes="144px"
                    className="object-cover rounded-full"
                  />
                </div>
              </motion.div>

              {/* Progress Indicator */}
              <div className="flex flex-col items-center space-y-1">
                <motion.h2
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-3xl font-black tracking-widest text-white font-sans uppercase leading-none"
                >
                  KIMIKO
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.6 }}
                  transition={{ delay: 0.4 }}
                  className="text-[10px] uppercase tracking-[0.3em] text-primary font-bold mt-1.5"
                >
                  Sushi & Rolls
                </motion.p>
              </div>

              {/* Loader progress bar */}
              <div className="flex flex-col items-center space-y-2">
                <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden relative">
                  <motion.div
                    className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-primary via-pink-500 to-rose-400 rounded-full"
                    style={{ width: `${progress}%` }}
                    transition={{ ease: "easeInOut" }}
                  />
                </div>
                <span className="text-[10px] font-mono text-slate-500 tracking-wider">
                  {progress}%
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className={loading ? "h-screen overflow-hidden" : "contents"}>
        {children}
      </div>
    </>
  );
}
