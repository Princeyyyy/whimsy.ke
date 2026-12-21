/**
 * Complete photographic mapping for all 30 product illustrations.
 * Primary studio shots (`public/products/*.png`) + bespoke Nano Banana
 * alternate lifestyle hover shots (`public/products/hover-*.jpg`).
 */

export interface PhotoConfig {
  src: string;
  objectPosition?: string;
  scale?: string;
  hoverSrc?: string;
  hoverObjectPosition?: string;
  hoverScale?: string;
}

export const PRODUCT_PHOTOS: Record<string, PhotoConfig> = {
  // Direct Studio Photography + bespoke Nano Banana hover-swap lifestyle shots
  "shoulder-bag": {
    src: "/products/shoulder-bag.png",
    hoverSrc: "/products/hover-shoulder-bag.jpg",
    hoverObjectPosition: "center center",
  },
  "mini-tote": {
    src: "/products/mini-tote.png",
    hoverSrc: "/products/hover-mini-tote.jpg",
    hoverObjectPosition: "center center",
  },
  "charm-pouch": {
    src: "/products/charm-pouch.png",
    hoverSrc: "/products/hover-charm-pouch.jpg",
    hoverObjectPosition: "center center",
  },
  "candle-jar": {
    src: "/products/candle-jar.png",
    hoverSrc: "/products/hover-candle-jar.jpg",
    hoverObjectPosition: "center center",
  },
  "cereal-bowl": {
    src: "/products/cereal-bowl.png",
    hoverSrc: "/products/hover-cereal-bowl.jpg",
    hoverObjectPosition: "center center",
  },
  journal: {
    src: "/products/journal.png",
    hoverSrc: "/products/hover-journal.jpg",
    hoverObjectPosition: "center center",
  },
  "colouring-book": {
    src: "/products/colouring-book.png",
    hoverSrc: "/products/hover-journal.jpg",
    hoverObjectPosition: "center 35%",
  },
  "makeup-pouch": {
    src: "/products/makeup-pouch.png",
    hoverSrc: "/products/hover-makeup-pouch.jpg",
    hoverObjectPosition: "center center",
  },
  "bead-kit": {
    src: "/products/bead-kit.png",
    hoverSrc: "/products/hover-charm-pouch.jpg",
    hoverObjectPosition: "center center",
  },
  "pink-tote": {
    src: "/products/pink-tote.png",
    hoverSrc: "/products/hover-pink-tote.jpg",
    hoverObjectPosition: "center center",
  },
  "lunch-box": {
    src: "/products/lunch-box.png",
    hoverSrc: "/products/hover-cereal-bowl.jpg",
    hoverObjectPosition: "center center",
  },
  "tea-set": {
    src: "/products/tea-set.png",
    hoverSrc: "/products/hover-tea-set.jpg",
    hoverObjectPosition: "center center",
  },
  "trinket-tray": {
    src: "/products/trinket-tray.png",
    hoverSrc: "/products/hover-candle-jar.jpg",
    hoverObjectPosition: "center 40%",
  },
  "wall-frame": {
    src: "/products/wall-frame.png",
    hoverSrc: "/products/hover-wall-frame.jpg",
    hoverObjectPosition: "center center",
  },
  "bedsheet-set": {
    src: "/products/bedsheet-set.png",
    hoverSrc: "/products/hover-wall-frame.jpg",
    hoverObjectPosition: "center 45%",
  },

  // Companion Product Kinds (also paired with bespoke Nano Banana hover shots)
  "ceramic-plate": {
    src: "/products/ceramic-plate.jpg",
    objectPosition: "center center",
    hoverSrc: "/products/hover-cereal-bowl.jpg",
    hoverObjectPosition: "center center",
  },
  "ceramic-mug": {
    src: "/products/ceramic-mug.jpg",
    objectPosition: "center center",
    hoverSrc: "/products/hover-tea-set.jpg",
    hoverObjectPosition: "center center",
  },
  "water-bottle": {
    src: "/products/lunch-box.png",
    objectPosition: "80% 50%",
    scale: "scale-110",
    hoverSrc: "/products/hover-mini-tote.jpg",
    hoverObjectPosition: "center center",
  },
  "house-shoes": {
    src: "/products/bedsheet-set.png",
    objectPosition: "50% 85%",
    hoverSrc: "/products/hover-wall-frame.jpg",
    hoverObjectPosition: "center center",
  },
  "phone-case": {
    src: "/products/charm-pouch.png",
    objectPosition: "45% 50%",
    scale: "scale-105",
    hoverSrc: "/products/hover-shoulder-bag.jpg",
    hoverObjectPosition: "center center",
  },
  "gift-bundle": {
    src: "/products/tea-set.png",
    objectPosition: "center 45%",
    hoverSrc: "/products/hover-tea-set.jpg",
    hoverObjectPosition: "center center",
  },
  "hair-clips": {
    src: "/products/trinket-tray.png",
    objectPosition: "center 40%",
    scale: "scale-115",
    hoverSrc: "/products/hover-makeup-pouch.jpg",
    hoverObjectPosition: "center center",
  },
  "desk-organiser": {
    src: "/products/journal.png",
    objectPosition: "55% 35%",
    scale: "scale-110",
    hoverSrc: "/products/hover-journal.jpg",
    hoverObjectPosition: "center center",
  },
  "sticker-sheet": {
    src: "/products/paper-goods-category.jpg",
    objectPosition: "center center",
    hoverSrc: "/products/hover-journal.jpg",
    hoverObjectPosition: "center center",
  },
  "fluffy-cushion": {
    src: "/products/bedsheet-set.png",
    objectPosition: "center 25%",
    scale: "scale-120",
    hoverSrc: "/products/hover-candle-jar.jpg",
    hoverObjectPosition: "center center",
  },
  "throw-blanket": {
    src: "/products/bedsheet-set.png",
    objectPosition: "center 75%",
    scale: "scale-115",
    hoverSrc: "/products/hover-candle-jar.jpg",
    hoverObjectPosition: "center 35%",
  },
  "mini-mirror": {
    src: "/products/trinket-tray.png",
    objectPosition: "45% 45%",
    scale: "scale-120",
    hoverSrc: "/products/hover-makeup-pouch.jpg",
    hoverObjectPosition: "center center",
  },
  "washi-tape": {
    src: "/products/paper-goods-category.jpg",
    objectPosition: "60% 65%",
    scale: "scale-115",
    hoverSrc: "/products/hover-journal.jpg",
    hoverObjectPosition: "center 60%",
  },
  "gel-pens": {
    src: "/products/paper-goods-category.jpg",
    objectPosition: "30% 40%",
    scale: "scale-115",
    hoverSrc: "/products/hover-journal.jpg",
    hoverObjectPosition: "center 30%",
  },
  "mug-journal-set": {
    src: "/products/journal.png",
    objectPosition: "center center",
    hoverSrc: "/products/hover-tea-set.jpg",
    hoverObjectPosition: "center center",
  },
};

export const PRODUCT_PHOTO_KINDS: readonly string[] = Object.keys(PRODUCT_PHOTOS);
