"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface MotionButtonProps {
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost";
  onClick?: () => void;
  href?: string;
  className?: string;
  type?: "button" | "submit";
  ariaLabel?: string;
}

const baseClass =
  "inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm tracking-wide transition-colors duration-200 cursor-pointer";

const variants = {
  primary:
    "bg-[#ff1493] text-white hover:bg-[#cc1077] focus-visible:ring-2 focus-visible:ring-[#ff1493] focus-visible:ring-offset-2",
  outline:
    "border-2 border-white text-white hover:bg-white hover:text-[#0f0f1e] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2",
  ghost:
    "text-white hover:text-[#ff1493] focus-visible:ring-2 focus-visible:ring-[#ff1493]",
};

export default function MotionButton({
  children,
  variant = "primary",
  onClick,
  href,
  className = "",
  type = "button",
  ariaLabel,
}: MotionButtonProps) {
  const cls = `${baseClass} ${variants[variant]} ${className}`;

  const motionProps = {
    whileHover: { scale: 1.04 },
    whileTap: { scale: 0.97 },
    transition: { type: "spring" as const, stiffness: 400, damping: 20 },
  };

  if (href) {
    return (
      <motion.a href={href} className={cls} aria-label={ariaLabel} {...motionProps}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={cls}
      aria-label={ariaLabel}
      {...motionProps}
    >
      {children}
    </motion.button>
  );
}
