"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

interface ClientLayoutWrapperProps {
  children: React.ReactNode;
}

export function ClientLayoutWrapper({ children }: ClientLayoutWrapperProps) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Hide loader immediately after client-side mount for instant site access
    const frame = requestAnimationFrame(() => {
      setLoading(false);
    });
    return () => cancelAnimationFrame(frame);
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
              scale: 1.02,
              filter: "blur(8px)",
              transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } 
            }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-slate-950 text-white select-none pointer-events-none"
          >
            {/* Pulsing background radial glow */}
            <motion.div
              animate={{ 
                scale: [1, 1.15, 1],
                opacity: [0.15, 0.3, 0.15]
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 2, 
                ease: "easeInOut" 
              }}
              className="absolute w-[280px] h-[280px] md:w-[400px] md:h-[400px] bg-primary rounded-full blur-[80px] md:blur-[120px]"
            />
            
            <div className="relative flex flex-col items-center space-y-6 z-10">
              {/* Premium breathing/pulsing logo container */}
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ 
                  scale: [0.96, 1.04, 0.96],
                  opacity: 1 
                }}
                transition={{ 
                  scale: {
                    repeat: Infinity,
                    duration: 2,
                    ease: "easeInOut"
                  },
                  opacity: {
                    duration: 0.25
                  }
                }}
                className="relative w-32 h-32 md:w-36 md:h-36 rounded-full p-1 bg-white border border-primary/20 shadow-[0_0_35px_rgba(224,96,126,0.2)]"
              >
                <div className="w-full h-full rounded-full overflow-hidden relative">
                  <Image
                    src="/kimiko-assets/logo.jpg"
                    alt="KIMIKO"
                    fill
                    priority
                    sizes="144px"
                    className="object-cover rounded-full"
                  />
                </div>
              </motion.div>

              {/* Title & Subtitle */}
              <div className="flex flex-col items-center space-y-1 text-center">
                <motion.h2
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-2xl font-black tracking-widest text-white font-sans uppercase leading-none"
                >
                  KIMIKO
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.6 }}
                  className="text-[9px] uppercase tracking-[0.25em] text-primary font-bold mt-1"
                >
                  Sushi & Rolls
                </motion.p>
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
