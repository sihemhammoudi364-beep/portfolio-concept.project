"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer, viewportConfig } from "@/lib/motion";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  centered = true,
  light = false,
}: SectionHeadingProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      className={`${centered ? "text-center" : ""} mb-12 md:mb-16`}
    >
      {eyebrow && (
        <motion.p
          variants={fadeUp}
          className="text-sm font-semibold uppercase tracking-[0.25em] text-magenta mb-3"
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        variants={fadeUp}
        className={`font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight ${
          light ? "text-[#0f0f1e]" : "text-white"
        }`}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={fadeUp}
          className={`mt-4 text-lg max-w-2xl ${centered ? "mx-auto" : ""} ${
            light ? "text-gray-600" : "text-muted"
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
