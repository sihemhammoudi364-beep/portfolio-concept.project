"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Star } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import WaveDivider from "@/components/ui/WaveDivider";
import { staggerContainer, fadeUp, viewportConfig } from "@/lib/motion";
import { images } from "@/lib/images";

const testimonials = [
  {
    name: "Isabelle Laurent",
    role: "Bride, Paris Wedding 2024",
    avatar: images.testimonials.avatar1,
    quote:
      "Borcelle transformed our wedding into something I had only ever dreamed possible. The floral arch was so breathtaking that guests stopped mid-sentence just to stare. Absolutely transcendent.",
    rating: 5,
  },
  {
    name: "James Whitmore",
    role: "Creative Director, London",
    avatar: images.testimonials.avatar2,
    quote:
      "We engaged Borcelle for our headquarters installation and the result redefined what corporate art can be. The piece lives, breathes, and shifts with the seasons. Pure genius.",
    rating: 5,
  },
  {
    name: "Sofia Marchetti",
    role: "Event Host, Milan Gala",
    avatar: images.testimonials.avatar3,
    quote:
      "When I told them I wanted 'drama without ego,' they delivered exactly that. Three hundred guests and the flowers were all anyone could talk about. Borcelle never disappoints.",
    rating: 5,
  },
  {
    name: "Ravi Patel",
    role: "Founder, Mumbai Luxury Brand",
    avatar: images.testimonials.avatar4,
    quote:
      "From the first consultation to the final bloom, every interaction with Borcelle was exquisite. They understood our brand language before we even articulated it. Incomparable.",
    rating: 5,
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-[#ff1493] text-[#ff1493]" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative bg-[#1a1a2e] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          eyebrow="Client Love"
          title="Words from Bold Souls"
          subtitle="Voices from the extraordinary people who trusted us with their most important moments."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {testimonials.map((t) => (
            <motion.article
              key={t.name}
              variants={fadeUp}
              whileHover={{ y: -6, boxShadow: "0 20px 40px rgba(255,20,147,0.12)" }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="bg-[#0f0f1e] border border-white/8 rounded-2xl p-6 flex flex-col gap-4"
            >
              <StarRating count={t.rating} />

              <blockquote className="text-gray-300 text-sm leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <div className="flex items-center gap-3 pt-2 border-t border-white/10">
                <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={t.avatar.src}
                    alt={t.avatar.alt}
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{t.name}</p>
                  <p className="text-gray-500 text-xs">{t.role}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>

      <WaveDivider fromColor="#1a1a2e" toColor="#0f0f1e" flip />
    </section>
  );
}
