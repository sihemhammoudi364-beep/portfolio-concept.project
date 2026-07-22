"use client";

import { motion } from "framer-motion";
import { Instagram, Twitter, Facebook, Linkedin, Flower } from "lucide-react";
import { staggerContainer, fadeUp, viewportConfig } from "@/lib/motion";

const collections = ["Romance", "Luxury", "Events", "Subscriptions", "Editorial"];
const company = ["Our Story", "Sustainability", "Press", "Careers", "Contact"];
const socials = [
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Twitter,  label: "Twitter/X", href: "#" },
  { icon: Facebook, label: "Facebook",  href: "#" },
  { icon: Linkedin, label: "LinkedIn",  href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1a1a2e] border-t border-white/10" role="contentinfo">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12"
        >
          {/* Brand column */}
          <motion.div variants={fadeUp}>
            <div className="flex items-center gap-2 mb-4">
              <Flower size={20} className="text-[#ff1493]" aria-hidden="true" />
              <span className="font-display text-xl font-bold text-white tracking-wider">
                Borcelle
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Luxury florals for bold souls. Bespoke arrangements crafted with intention
              for those who refuse to be ordinary.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#ff1493] hover:border-[#ff1493]/40 transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Collections */}
          <motion.div variants={fadeUp}>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
              Collections
            </h3>
            <ul className="space-y-3">
              {collections.map((item) => (
                <li key={item}>
                  <a
                    href="#services"
                    className="text-gray-400 text-sm hover:text-[#ff1493] transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div variants={fadeUp}>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
              Company
            </h3>
            <ul className="space-y-3">
              {company.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-400 text-sm hover:text-[#ff1493] transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Connect */}
          <motion.div variants={fadeUp}>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
              Connect
            </h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>
                <a href="mailto:hello@borcelle.com" className="hover:text-[#ff1493] transition-colors">
                  hello@borcelle.com
                </a>
              </li>
              <li>
                <a href="tel:+33123456789" className="hover:text-[#ff1493] transition-colors">
                  +33 1 23 45 67 89
                </a>
              </li>
              <li className="text-gray-500">
                12 Rue de la Paix<br />
                75002 Paris, France
              </li>
              <li className="pt-2">
                <span className="inline-block px-3 py-1 rounded-full bg-[#ff1493]/10 border border-[#ff1493]/20 text-[#ff1493] text-xs font-medium">
                  Mon–Fri, 9am–6pm CET
                </span>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Borcelle Atelier. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
