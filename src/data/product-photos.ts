/**
 * Complete photographic + bespoke SVG mapping for all 30 product kinds.
 * - 17 studio photos (`public/products/*.png` + `ceramic-mug.jpg` + `ceramic-plate.jpg`)
 * - 13 bespoke studio SVGs (`public/products/*.svg`)
 * - 10 Nano Banana alternate hover lifestyle photos (`public/products/hover-*.jpg`)
 * - 5 bespoke alternate hover SVGs (`public/products/hover-*.svg`)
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
  // 15 Original Studio Photos + dedicated hover-swap scenes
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
    hoverSrc: "/products/hover-colouring-book.svg",
    hoverObjectPosition: "center center",
  },
  "makeup-pouch": {
    src: "/products/makeup-pouch.png",
    hoverSrc: "/products/hover-makeup-pouch.jpg",
    hoverObjectPosition: "center center",
  },
  "bead-kit": {
    src: "/products/bead-kit.png",
    hoverSrc: "/products/hover-bead-kit.svg",
    hoverObjectPosition: "center center",
  },
  "pink-tote": {
    src: "/products/pink-tote.png",
    hoverSrc: "/products/hover-pink-tote.jpg",
    hoverObjectPosition: "center center",
  },
  "lunch-box": {
    src: "/products/lunch-box.png",
    hoverSrc: "/products/hover-lunch-box.svg",
    hoverObjectPosition: "center center",
  },
  "tea-set": {
    src: "/products/tea-set.png",
    hoverSrc: "/products/hover-tea-set.jpg",
    hoverObjectPosition: "center center",
  },
  "trinket-tray": {
    src: "/products/trinket-tray.png",
    hoverSrc: "/products/hover-trinket-tray.svg",
    hoverObjectPosition: "center center",
  },
  "wall-frame": {
    src: "/products/wall-frame.png",
    hoverSrc: "/products/hover-wall-frame.jpg",
    hoverObjectPosition: "center center",
  },
  "bedsheet-set": {
    src: "/products/bedsheet-set.png",
    hoverSrc: "/products/hover-bedsheet-set.svg",
    hoverObjectPosition: "center center",
  },

  // 2 Dedicated Nano Banana Studio Photos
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

  // 13 Dedicated Bespoke Studio SVGs (zero reused crops!)
  "water-bottle": {
    src: "/products/water-bottle.svg",
    hoverSrc: "/products/hover-mini-tote.jpg",
    hoverObjectPosition: "center center",
  },
  "house-shoes": {
    src: "/products/house-shoes.svg",
    hoverSrc: "/products/hover-bedsheet-set.svg",
    hoverObjectPosition: "center center",
  },
  "phone-case": {
    src: "/products/phone-case.svg",
    hoverSrc: "/products/hover-shoulder-bag.jpg",
    hoverObjectPosition: "center center",
  },
  "gift-bundle": {
    src: "/products/gift-bundle.svg",
    hoverSrc: "/products/hover-tea-set.jpg",
    hoverObjectPosition: "center center",
  },
  "hair-clips": {
    src: "/products/hair-clips.svg",
    hoverSrc: "/products/hover-trinket-tray.svg",
    hoverObjectPosition: "center center",
  },
  "desk-organiser": {
    src: "/products/desk-organiser.svg",
    hoverSrc: "/products/hover-journal.jpg",
    hoverObjectPosition: "center center",
  },
  "sticker-sheet": {
    src: "/products/sticker-sheet.svg",
    hoverSrc: "/products/hover-colouring-book.svg",
    hoverObjectPosition: "center center",
  },
  "fluffy-cushion": {
    src: "/products/fluffy-cushion.svg",
    hoverSrc: "/products/hover-bedsheet-set.svg",
    hoverObjectPosition: "center center",
  },
  "throw-blanket": {
    src: "/products/throw-blanket.svg",
    hoverSrc: "/products/hover-candle-jar.jpg",
    hoverObjectPosition: "center center",
  },
  "mini-mirror": {
    src: "/products/mini-mirror.svg",
    hoverSrc: "/products/hover-makeup-pouch.jpg",
    hoverObjectPosition: "center center",
  },
  "washi-tape": {
    src: "/products/washi-tape.svg",
    hoverSrc: "/products/hover-journal.jpg",
    hoverObjectPosition: "center center",
  },
  "gel-pens": {
    src: "/products/gel-pens.svg",
    hoverSrc: "/products/hover-journal.jpg",
    hoverObjectPosition: "center center",
  },
  "mug-journal-set": {
    src: "/products/mug-journal-set.svg",
    hoverSrc: "/products/hover-tea-set.jpg",
    hoverObjectPosition: "center center",
  },
};

export const PRODUCT_PHOTO_KINDS: readonly string[] = Object.keys(PRODUCT_PHOTOS);
