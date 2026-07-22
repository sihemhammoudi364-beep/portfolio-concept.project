"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Leaf, Award, Globe } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import MotionButton from "@/components/ui/MotionButton";
import WaveDivider from "@/components/ui/WaveDivider";
import { fadeLeft, fadeRight, staggerContainer, fadeUp, viewportConfig } from "@/lib/motion";
import { images } from "@/lib/images";

const pillars = [
  { icon: Leaf,  label: "Sustainably sourced",  desc: "Farm-direct flowers, zero-waste studio practice." },
  { icon: Award, label: "Award-winning design",  desc: "Featured in Vogue, Harper's Bazaar, and Wallpaper*." },
  { icon: Globe, label: "International reach",   desc: "Delivering breathtaking arrangements across 30 cities." },
];

export default function About() {
  return (
    <section id="about" className="relative bg-[#1a1a2e]">
      <WaveDivider fromColor="#0f0f1e" toColor="#1a1a2e" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image side */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="relative"
          >
            <div className="relative h-[520px] md:h-[640px] rounded-2xl overflow-hidden">
              <Image
                src={images.about.src}
                alt={images.about.alt}
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e]/50 to-transparent" />
            </div>

            {/* Floating stat card */}
            <motion.div
              initial={{ opacity: 0, y: 30, x: 20 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={viewportConfig}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-8 -right-4 md:right-[-2rem] bg-[#0f0f1e] border border-white/10 rounded-xl px-6 py-4 shadow-2xl"
            >
              <p className="font-display text-4xl font-bold text-[#ff1493]">15+</p>
              <p className="text-sm text-gray-400 mt-1">Years of Excellence</p>
            </motion.div>

            {/* Accent border */}
            <div
              className="absolute -top-4 -left-4 w-32 h-32 rounded-2xl border-2 border-[#ff1493]/30 -z-10"
              aria-hidden="true"
            />
          </motion.div>

          {/* Text side */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <SectionHeading
              eyebrow="Our Story"
              title="Born from Passion, Grown with Purpose"
              centered={false}
            />

            <div className="space-y-5 text-gray-300 leading-relaxed mb-8">
              <p>
                Borcelle began in a small Parisian atelier in 2011, when founder{" "}
                <span className="text-white font-medium">Élise Moreau</span> decided the
                world needed florals that felt bold, intentional, and deeply personal.
                What started as a single studio has blossomed into a globally recognised
                luxury atelier.
              </p>
              <p>
                Every arrangement we create is a collaboration — between the natural
                world's wild beauty and the refined vision of our artists. We work only
                with the finest seasonal blooms, sourced directly from family farms in
                France, Colombia, and Japan.
              </p>
              <p>
                Our commitment to sustainability is woven into everything: biodegradable
                packaging, carbon-offset deliveries, and a zero-waste studio policy
                adopted in 2019.
              </p>
            </div>

            {/* Pillars */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="space-y-4 mb-10"
            >
              {pillars.map(({ icon: Icon, label, desc }) => (
                <motion.div
                  key={label}
                  variants={fadeUp}
                  className="flex items-start gap-4"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#ff1493]/10 border border-[#ff1493]/20 flex items-center justify-center">
                    <Icon size={18} className="text-[#ff1493]" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">{label}</p>
                    <p className="text-sm text-gray-400">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <MotionButton href="#services">Explore Collections</MotionButton>
          </motion.div>
        </div>
      </div>

      <WaveDivider fromColor="#1a1a2e" toColor="#0f0f1e" flip />
    </section>
  );
}
