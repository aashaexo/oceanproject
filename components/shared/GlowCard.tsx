"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  hoverScale?: boolean;
}

export default function GlowCard({ children, className, hoverScale = true }: GlowCardProps) {
  return (
    <motion.div
      className={cn(
        "group relative bg-[var(--bg-card)] border border-[var(--border)] rounded-xl overflow-hidden",
        "transition-all duration-300",
        hoverScale && "hover:border-[var(--border-hover)]",
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={hoverScale ? { scale: 1.02 } : {}}
    >
      {children}
      {/* Blue glow effect at bottom */}
      <motion.div
        className="absolute bottom-0 left-[10%] right-[10%] h-[1px] bg-[var(--primary)] rounded-full opacity-60 pointer-events-none"
        style={{
          boxShadow: `
            0 0 10px #020486,
            0 0 20px #020486,
            0 0 40px rgba(2, 4, 134, 0.8),
            0 0 80px rgba(2, 4, 134, 0.4)
          `,
        }}
        animate={{
          opacity: [0.6, 0.8, 0.6],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-0 left-[10%] right-[10%] h-[1px] bg-[var(--primary-light)] rounded-full opacity-0 group-hover:opacity-100 pointer-events-none"
        style={{
          boxShadow: `
            0 0 15px #0a10d4,
            0 0 30px #0a10d4,
            0 0 60px rgba(2, 4, 134, 1),
            0 0 100px rgba(2, 4, 134, 0.6)
          `,
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}
