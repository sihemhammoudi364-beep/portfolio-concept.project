export const images = {
  hero: {
    src: "https://images.unsplash.com/photo-1487530811015-780be63b60ec?w=1600&q=85",
    alt: "Luxury floral arrangement with deep red roses",
    width: 1600,
    height: 900,
  },

  about: {
    src: "https://images.unsplash.com/photo-1490750967868-88df5691cc25?w=900&q=85",
    alt: "Florist hand-crafting a bespoke arrangement",
    width: 900,
    height: 1100,
  },

  services: {
    romance: {
      src: "https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?w=700&q=85",
      alt: "Romance collection — soft pink peonies and garden roses",
      width: 700,
      height: 500,
    },
    luxury: {
      src: "https://images.unsplash.com/photo-1453728013993-6d66e9c9123a?w=700&q=85",
      alt: "Luxury collection — dramatic dark florals",
      width: 700,
      height: 500,
    },
    events: {
      src: "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?w=700&q=85",
      alt: "Events collection — grand ceremony installations",
      width: 700,
      height: 500,
    },
  },

  gallery: [
    {
      id: "g1",
      src: "https://images.unsplash.com/photo-1487530811015-780be63b60ec?w=800&q=85",
      alt: "Editorial bouquet in deep crimson",
      width: 800,
      height: 1000,
      span: "tall",
    },
    {
      id: "g2",
      src: "https://images.unsplash.com/photo-1490750967868-88df5691cc25?w=800&q=85",
      alt: "Florist at work in the atelier",
      width: 800,
      height: 600,
      span: "wide",
    },
    {
      id: "g3",
      src: "https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?w=800&q=85",
      alt: "Soft blush peonies arrangement",
      width: 800,
      height: 900,
      span: "normal",
    },
    {
      id: "g4",
      src: "https://images.unsplash.com/photo-1453728013993-6d66e9c9123a?w=800&q=85",
      alt: "Moody dark floral centerpiece",
      width: 800,
      height: 700,
      span: "normal",
    },
    {
      id: "g5",
      src: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=85",
      alt: "Wedding ceremony arch in full bloom",
      width: 800,
      height: 1100,
      span: "tall",
    },
    {
      id: "g6",
      src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=85",
      alt: "Luxury table arrangement in crystal vase",
      width: 800,
      height: 600,
      span: "wide",
    },
  ],

  testimonials: {
    avatar1: {
      src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
      alt: "Isabelle Laurent",
      width: 100,
      height: 100,
    },
    avatar2: {
      src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
      alt: "James Whitmore",
      width: 100,
      height: 100,
    },
    avatar3: {
      src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
      alt: "Sofia Marchetti",
      width: 100,
      height: 100,
    },
    avatar4: {
      src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
      alt: "Ravi Patel",
      width: 100,
      height: 100,
    },
  },
} as const;

export type GalleryImage = (typeof images.gallery)[number];
