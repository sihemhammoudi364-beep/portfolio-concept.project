"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { staggerContainer, scaleIn, modalBackdrop, modalContent, viewportConfig } from "@/lib/motion";
import { useBorcelleStore } from "@/lib/store";
import { images, type GalleryImage } from "@/lib/images";

export default function Gallery() {
  const { lightboxImage, openLightbox, closeLightbox } = useBorcelleStore();

  // Close on ESC
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
    },
    [closeLightbox]
  );

  useEffect(() => {
    if (lightboxImage) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [lightboxImage, handleKeyDown]);

  return (
    <section id="gallery" className="relative bg-[#0f0f1e] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          eyebrow="Gallery"
          title="A Glimpse of Our World"
          subtitle="Every image is a story — of petals, light, and the pursuit of perfection."
        />

        {/* Masonry grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="columns-2 md:columns-3 gap-4 space-y-4"
        >
          {images.gallery.map((img: GalleryImage) => (
            <GalleryItem key={img.id} image={img} onClick={() => openLightbox(img)} />
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <Lightbox image={lightboxImage} onClose={closeLightbox} />
        )}
      </AnimatePresence>
    </section>
  );
}

function GalleryItem({
  image,
  onClick,
}: {
  image: GalleryImage;
  onClick: () => void;
}) {
  return (
    <motion.div
      variants={scaleIn}
      className="relative break-inside-avoid rounded-xl overflow-hidden cursor-pointer group mb-4"
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`View ${image.alt}`}
      onKeyDown={(e) => e.key === "Enter" && onClick()}
    >
      <div
        className="relative w-full"
        style={{ paddingBottom: image.span === "tall" ? "125%" : image.span === "wide" ? "66%" : "100%" }}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-108"
          sizes="(max-width: 768px) 50vw, 33vw"
        />
      </div>

      {/* Hover overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 bg-[#ff1493]/30 backdrop-blur-[2px] flex items-center justify-center"
        aria-hidden="true"
      >
        <div className="w-12 h-12 rounded-full bg-white/20 border border-white/40 flex items-center justify-center">
          <ZoomIn size={22} className="text-white" />
        </div>
      </motion.div>
    </motion.div>
  );
}

function Lightbox({
  image,
  onClose,
}: {
  image: GalleryImage;
  onClose: () => void;
}) {
  return (
    <motion.div
      key="backdrop"
      variants={modalBackdrop}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
      style={{ backdropFilter: "blur(12px)", background: "rgba(10,10,24,0.85)" }}
      onClick={onClose}
      aria-modal="true"
      role="dialog"
      aria-label="Image lightbox"
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white z-10"
        aria-label="Close lightbox"
      >
        <X size={20} />
      </button>

      <motion.div
        key="content"
        variants={modalContent}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="relative max-w-4xl max-h-[85vh] w-full rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className="w-full h-full object-contain max-h-[85vh]"
          sizes="(max-width: 1024px) 95vw, 900px"
          priority
        />
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent p-6">
          <p className="text-white text-sm font-medium">{image.alt}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
