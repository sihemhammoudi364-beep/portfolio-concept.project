"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { ChevronDown, Sparkles } from "lucide-react";
import FloatingFlowers from "@/components/ui/FloatingFlowers";
import MotionButton from "@/components/ui/MotionButton";
import { heroHeadline, fadeUp, staggerContainer, viewportConfig } from "@/lib/motion";
import { images } from "@/lib/images";

export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0f0f1e]"
      aria-label="Hero — Borcelle luxury florals"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={images.hero.src}
          alt={images.hero.alt}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Deep gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f1e]/70 via-[#0f0f1e]/60 to-[#0f0f1e]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f0f1e]/50 via-transparent to-[#0f0f1e]/30" />
      </div>

      {/* Ambient glow blobs */}
      <div
        className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20 z-0"
        style={{ background: "radial-gradient(circle, #ff1493, transparent)" }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-15 z-0"
        style={{ background: "radial-gradient(circle, #8b5cf6, transparent)" }}
        aria-hidden="true"
      />

      {/* Floating flowers */}
      <FloatingFlowers className="z-0" />

      {/* Hero content */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center max-w-5xl mx-auto px-6 lg:px-8"
      >
        {/* Eyebrow */}
        <motion.div
          variants={fadeUp}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#ff1493]/40 bg-[#ff1493]/10 text-[#ff1493] text-xs font-semibold uppercase tracking-widest mb-8"
        >
          <Sparkles size={12} />
          Luxury Atelier · Est. 2011
          <Sparkles size={12} />
        </motion.div>

        {/* Main headline */}
        <div className="overflow-hidden mb-4">
          <motion.h1
            variants={heroHeadline}
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight text-white"
          >
            Luxury Florals
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-8">
          <motion.h1
            variants={heroHeadline}
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight"
            style={{
              background: "linear-gradient(135deg, #ff1493, #8b5cf6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            for Bold Souls.
          </motion.h1>
        </div>

        {/* Subtitle */}
        <motion.p
          variants={fadeUp}
          className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Bespoke floral experiences crafted for the discerning — weddings, intimate
          celebrations, and editorial installations that demand to be remembered.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <MotionButton href="#services" variant="primary" className="glow-magenta text-base px-9 py-4">
            Explore Collections
          </MotionButton>
          <MotionButton href="#about" variant="outline" className="text-base px-9 py-4">
            Our Story
          </MotionButton>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-white/50"
        aria-hidden="true"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={reduced ? {} : { y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
