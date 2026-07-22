"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Heart, Crown, Star, ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import WaveDivider from "@/components/ui/WaveDivider";
import { staggerContainer, scaleIn, viewportConfig } from "@/lib/motion";
import { images } from "@/lib/images";

const services = [
  {
    icon: Heart,
    title: "Romance",
    tagline: "Whisper it in petals",
    description:
      "Intimate arrangements for proposals, anniversaries, and the tender moments that deserve more than words. Lush garden roses, peonies, and ranunculus in a palette made for love.",
    image: images.services.romance,
    accent: "#ff1493",
    href: "#contact",
  },
  {
    icon: Crown,
    title: "Luxury",
    tagline: "Unapologetically opulent",
    description:
      "Statement pieces that command a room. Architectural compositions featuring rare orchids, proteas, and theatrical foliage — for interiors that refuse to be ordinary.",
    image: images.services.luxury,
    accent: "#8b5cf6",
    href: "#contact",
  },
  {
    icon: Star,
    title: "Events",
    tagline: "Grand by design",
    description:
      "Full-scale installations and styling for weddings, galas, and editorial productions. From ceremony arches to table scapes that extend across entire ballrooms.",
    image: images.services.events,
    accent: "#ff1493",
    href: "#contact",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative bg-[#0f0f1e] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          eyebrow="Collections"
          title="Three Worlds of Bloom"
          subtitle="Each collection is a distinct aesthetic universe — choose the one that speaks to your vision."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid md:grid-cols-3 gap-8"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                variants={scaleIn}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="group relative bg-[#1a1a2e] rounded-2xl overflow-hidden border border-white/5 cursor-pointer"
                style={
                  {
                    "--accent": service.accent,
                  } as React.CSSProperties
                }
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e] via-[#1a1a2e]/20 to-transparent" />

                  {/* Hover overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center"
                    style={{ background: `${service.accent}CC` }}
                  >
                    <p className="text-white font-medium leading-relaxed text-sm mb-4">
                      {service.description}
                    </p>
                    <a
                      href={service.href}
                      className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white text-[#0f0f1e] text-sm font-semibold hover:bg-gray-100 transition-colors"
                    >
                      Explore <ArrowRight size={14} />
                    </a>
                  </motion.div>
                </div>

                {/* Card body */}
                <div className="p-6">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                    style={{ background: `${service.accent}20`, border: `1px solid ${service.accent}40` }}
                  >
                    <Icon size={20} style={{ color: service.accent }} />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white mb-1">
                    {service.title}
                  </h3>
                  <p className="text-sm italic" style={{ color: service.accent }}>
                    {service.tagline}
                  </p>
                </div>

                {/* Glow on hover */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ boxShadow: `inset 0 0 0 1px ${service.accent}50, 0 0 40px ${service.accent}20` }}
                  aria-hidden="true"
                />
              </motion.article>
            );
          })}
        </motion.div>
      </div>

      <WaveDivider fromColor="#0f0f1e" toColor="#1a1a2e" className="mt-20" />
    </section>
  );
}
