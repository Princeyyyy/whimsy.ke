import * as React from "react";
import Image from "next/image";
import { PRODUCT_PHOTOS } from "@/data/product-photos";
import { cn } from "@/lib/utils";

export type IllustrationKind =
  | "shoulder-bag"
  | "mini-tote"
  | "charm-pouch"
  | "ceramic-plate"
  | "ceramic-mug"
  | "wall-frame"
  | "bedsheet-set"
  | "water-bottle"
  | "house-shoes"
  | "phone-case"
  | "journal"
  | "colouring-book"
  | "makeup-pouch"
  | "bead-kit"
  | "gift-bundle"
  | "hair-clips"
  | "candle-jar"
  | "desk-organiser"
  | "sticker-sheet"
  | "cereal-bowl"
  | "pink-tote"
  | "fluffy-cushion"
  | "throw-blanket"
  | "lunch-box"
  | "mini-mirror"
  | "washi-tape"
  | "gel-pens"
  | "tea-set"
  | "trinket-tray"
  | "mug-journal-set";

export type IllustrationView = "main" | "variant" | "detail" | "lifestyle";

export type PastelBackdrop = "blush" | "lavender" | "mint" | "butter" | "cream";

export interface ProductIllustrationProps {
  kind: IllustrationKind;
  view?: IllustrationView;
  backdrop?: PastelBackdrop;
  alt: string;
  className?: string;
  /** Enable Rottique-style alternate image crossfade on parent `.group` hover */
  enableHoverSwap?: boolean;
}

const backdropClasses: Record<PastelBackdrop, string> = {
  blush: "bg-[#f8f5f6]",
  lavender: "bg-[#f7f5f9]",
  mint: "bg-[#f4f7f5]",
  butter: "bg-[#f9f8f3]",
  cream: "bg-[#f5f5f5]",
};

const viewImageClasses: Record<IllustrationView, string> = {
  main: "",
  variant: "hue-rotate-15 saturate-95",
  detail: "scale-[1.45] origin-[50%_42%]",
  lifestyle: "scale-[1.15] origin-bottom",
};

const viewLabels: Record<Exclude<IllustrationView, "main">, string> = {
  variant: "Alternate colourway",
  detail: "Detail",
  lifestyle: "In use",
};

export function ProductIllustration({
  kind,
  view = "main",
  backdrop = "blush",
  alt,
  className,
  enableHoverSwap = false,
}: ProductIllustrationProps) {
  const photoConfig = PRODUCT_PHOTOS[kind];
  const baseSrc = photoConfig?.src ?? "/products/shoulder-bag.png";
  const isLifestyleWithRealPhoto = view === "lifestyle" && Boolean(photoConfig?.hoverSrc);
  const photoSrc = isLifestyleWithRealPhoto ? photoConfig!.hoverSrc! : baseSrc;
  const objectPosition = isLifestyleWithRealPhoto
    ? (photoConfig?.hoverObjectPosition ?? "center center")
    : (photoConfig?.objectPosition ?? "center center");

  const showHoverImage = enableHoverSwap && view === "main" && Boolean(photoConfig?.hoverSrc);
  const primaryIsSvg = photoSrc.endsWith(".svg");
  const hoverIsSvg = Boolean(photoConfig?.hoverSrc?.endsWith(".svg"));

  return (
    <div
      className={cn(
        "relative flex aspect-4/5 w-full items-center justify-center overflow-hidden rounded-[12px] select-none",
        backdropClasses[backdrop],
        className,
      )}
    >
      {/* Primary studio image or SVG */}
      <Image
        src={photoSrc}
        alt={alt}
        fill
        unoptimized={primaryIsSvg}
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 90vw"
        style={{ objectPosition }}
        className={cn(
          "object-cover transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          !isLifestyleWithRealPhoto && photoConfig?.scale,
          !isLifestyleWithRealPhoto && viewImageClasses[view],
          showHoverImage && "group-hover:scale-[1.03] group-hover:opacity-0",
        )}
      />

      {/* Secondary alternate image or SVG revealed smoothly on hover */}
      {showHoverImage && photoConfig?.hoverSrc && (
        <Image
          src={photoConfig.hoverSrc}
          alt={`${alt} — alternate view`}
          fill
          unoptimized={hoverIsSvg}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 90vw"
          style={{ objectPosition: photoConfig.hoverObjectPosition ?? "center center" }}
          className={cn(
            "pointer-events-none scale-[1.02] object-cover opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:opacity-100",
            photoConfig.hoverScale,
          )}
        />
      )}

      {view !== "main" && (
        <span className="border-line text-plum absolute bottom-2.5 left-2.5 z-20 rounded-full border bg-white/90 px-2.5 py-0.5 font-sans text-xs font-medium">
          {viewLabels[view]}
        </span>
      )}
    </div>
  );
}
