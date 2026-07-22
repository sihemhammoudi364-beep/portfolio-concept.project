"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import WaveDivider from "@/components/ui/WaveDivider";
import { staggerContainer, fadeUp, viewportConfig } from "@/lib/motion";

const faqs = [
  {
    q: "How far in advance should I book for a wedding?",
    a: "We recommend booking at least 6–12 months in advance for weddings and large events, especially for peak season (April–October). However, do reach out regardless — we occasionally have last-minute availability and love a creative challenge.",
  },
  {
    q: "Do you deliver internationally?",
    a: "Yes. We ship curated arrangements to over 30 cities across Europe, North America, the Middle East, and Asia. International commissions are handled on a bespoke basis with dedicated logistics coordination.",
  },
  {
    q: "Can I request a custom colour palette or flower variety?",
    a: "Absolutely — bespoke is our default. Every arrangement begins with a consultation where we listen deeply to your vision, the occasion, and the feeling you want to evoke. Then we translate that into something entirely your own.",
  },
  {
    q: "What is your sustainability policy?",
    a: "We source 90% of our flowers from certified ethical farms, partner with local growers whenever seasonally possible, use fully compostable and recycled packaging, and offset all delivery emissions. Our studio operates a strict zero-waste policy.",
  },
  {
    q: "Do you offer floral subscriptions for corporate clients?",
    a: "We do. Our corporate subscription service delivers weekly or bi-weekly bespoke arrangements to offices, showrooms, hotels, and private residences — each one seasonal, unique, and designed to evolve with your space.",
  },
];

function AccordionItem({
  q,
  a,
  index,
}: {
  q: string;
  a: string;
  index: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      variants={fadeUp}
      className="border-b border-white/10"
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between py-5 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff1493] rounded-sm"
        aria-expanded={open}
        aria-controls={`faq-answer-${index}`}
        id={`faq-question-${index}`}
      >
        <span className="text-white font-semibold group-hover:text-[#ff1493] transition-colors pr-4">
          {q}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="flex-shrink-0 text-[#ff1493]"
          aria-hidden="true"
        >
          <ChevronDown size={20} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`faq-answer-${index}`}
            role="region"
            aria-labelledby={`faq-question-${index}`}
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{ overflow: "hidden" }}
          >
            <p className="pb-5 text-gray-400 leading-relaxed text-sm">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="relative bg-[#0f0f1e] py-20 md:py-28">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions, Answered"
          subtitle="Everything you need to know before we begin creating together."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-4"
          role="list"
        >
          {faqs.map((faq, i) => (
            <div key={i} role="listitem">
              <AccordionItem q={faq.q} a={faq.a} index={i} />
            </div>
          ))}
        </motion.div>
      </div>

      <WaveDivider fromColor="#0f0f1e" toColor="#1a1a2e" className="mt-20" />
    </section>
  );
}
