"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HudFrame, TargetingUI } from "@/components/ui/animated-hud-targeting-ui";

export default function Page() {
  const [mounted, setMounted] = useState(false);
  const [showTargeting, setShowTargeting] = useState(true);
  const [targetingKey, setTargetingKey] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  const svgAnimation = {
    hidden: { opacity: 0, scale: 0.95 },
    show: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
    hide: {
      opacity: 0,
      scale: 0.95,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen overflow-hidden bg-black text-white relative flex items-center justify-center">
      <HudFrame backgroundImage="https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=1920&auto=format&fit=crop">
        <div className="flex flex-col w-full h-screen relative overflow-hidden items-center justify-center">
          <motion.div
            key={targetingKey}
            initial="hidden"
            animate={showTargeting ? "show" : "hide"}
            variants={svgAnimation}
            className="flex items-center justify-center relative z-30"
          >
            <TargetingUI className="w-80 h-80 sm:w-96 sm:h-96 md:w-[480px] md:h-[480px]" />
          </motion.div>

          <div className="absolute bottom-12 z-30 flex items-center gap-4">
            <button
              onClick={() => {
                setShowTargeting(false);
                setTimeout(() => {
                  setTargetingKey((k) => k + 1);
                  setShowTargeting(true);
                }, 500);
              }}
              className="px-6 py-2.5 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full text-xs font-semibold uppercase tracking-widest hover:bg-white/20 transition-all cursor-pointer"
            >
              Re-Trigger Target Lock
            </button>
          </div>
        </div>
      </HudFrame>
    </div>
  );
}
