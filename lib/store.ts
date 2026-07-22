import { create } from "zustand";
import type { GalleryImage } from "./images";

interface BorcelleStore {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;

  lightboxImage: GalleryImage | null;
  openLightbox: (image: GalleryImage) => void;
  closeLightbox: () => void;
}

export const useBorcelleStore = create<BorcelleStore>((set) => ({
  mobileMenuOpen: false,
  setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),
  toggleMobileMenu: () =>
    set((state) => ({ mobileMenuOpen: !state.mobileMenuOpen })),

  lightboxImage: null,
  openLightbox: (image) => set({ lightboxImage: image }),
  closeLightbox: () => set({ lightboxImage: null }),
}));
