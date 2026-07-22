"use client";

import { motion } from "framer-motion";
import FloatingFlowers from "@/components/ui/FloatingFlowers";
import MotionButton from "@/components/ui/MotionButton";
import { staggerContainer, heroHeadline, fadeUp, viewportConfig } from "@/lib/motion";

export default function CTABand() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 md:py-36"
      style={{
        background: "linear-gradient(135deg, #cc1077 0%, #8b5cf6 50%, #1a1a2e 100%)",
      }}
      aria-label="Call to action"
    >
      {/* Background depth */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 20% 50%, #ff1493 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, #8b5cf6 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />

      {/* Ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full blur-3xl opacity-25"
        style={{ background: "radial-gradient(circle, #ff1493, #8b5cf6)" }}
        aria-hidden="true"
      />

      <FloatingFlowers className="z-0 opacity-80" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        className="relative z-10 text-center max-w-3xl mx-auto px-6 lg:px-8"
      >
        <motion.p
          variants={fadeUp}
          className="text-sm font-semibold uppercase tracking-widest text-white/70 mb-4"
        >
          Begin Your Story
        </motion.p>

        <div className="overflow-hidden mb-2">
          <motion.h2
            variants={heroHeadline}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight"
          >
            Ready to Celebrate
          </motion.h2>
        </div>
        <div className="overflow-hidden mb-8">
          <motion.h2
            variants={heroHeadline}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight"
          >
            in Full Bloom?
          </motion.h2>
        </div>

        <motion.p
          variants={fadeUp}
          className="text-white/80 text-lg leading-relaxed mb-10 max-w-xl mx-auto"
        >
          Whether you have a date on the calendar or just a dream in mind, we want to
          hear it. Let&apos;s create something unforgettable together.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <MotionButton
            href="mailto:hello@borcelle.com"
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-[#0f0f1e] text-base px-9 py-4"
          >
            hello@borcelle.com
          </MotionButton>
          <MotionButton
            href="tel:+33123456789"
            className="bg-white text-[#0f0f1e] hover:bg-gray-100 text-base px-9 py-4"
          >
            Call the Atelier
          </MotionButton>
        </motion.div>
      </motion.div>
    </section>
  );
}
