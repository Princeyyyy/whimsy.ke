"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { toast } from "sonner";
import { Bell, Check, Heart, Plus } from "lucide-react";
import type { Product } from "@/data/types";
import { copy } from "@/config/i18n";
import { useHydrated, useShopStore } from "@/features/cart/store";
import { trackEvent } from "@/lib/analytics";
import { formatKES } from "@/lib/formatters";
import { ProductIllustration } from "@/illustrations/product-illustrations";
import { cn } from "@/lib/utils";
import { fireMiniConfetti } from "@/lib/confetti";

export interface ProductCardProps {
  product: Product;
  className?: string;
}

export function resolveSwatchHex(label: string): string {
  const lower = label.toLowerCase();
  if (lower.includes("barbie") || lower.includes("bubblegum")) return "#f472aa";
  if (lower.includes("rose") || lower.includes("berry")) return "#e2588d";
  if (lower.includes("blush") || lower.includes("pink") || lower.includes("petal"))
    return "#f7c2d6";
  if (lower.includes("lavender") || lower.includes("lilac")) return "#ccb6dc";
  if (lower.includes("mint") || lower.includes("sage")) return "#b8e3cc";
  if (lower.includes("butter") || lower.includes("yellow") || lower.includes("lemon"))
    return "#f6e595";
  if (
    lower.includes("oat") ||
    lower.includes("beige") ||
    lower.includes("sand") ||
    lower.includes("tan")
  )
    return "#d9be9f";
  if (lower.includes("brown") || lower.includes("mocha") || lower.includes("chocolate"))
    return "#7b4f35";
  if (lower.includes("blue") || lower.includes("sky") || lower.includes("baby blue"))
    return "#b2d3ec";
  if (
    lower.includes("cream") ||
    lower.includes("vanilla") ||
    lower.includes("ivory") ||
    lower.includes("white")
  )
    return "#f4efe8";
  if (lower.includes("black") || lower.includes("charcoal")) return "#252525";
  if (lower.includes("peach") || lower.includes("coral")) return "#f4b9a6";
  if (lower.includes("red") || lower.includes("cherry")) return "#cf354b";
  if (lower.includes("gold")) return "#d4af5f";
  if (lower.includes("olive") || lower.includes("green")) return "#8a9255";
  return "#e8c8d4";
}

export function ProductCard({ product, className }: ProductCardProps) {
  const hydrated = useHydrated();
  const addItem = useShopStore((s) => s.addItem);
  const toggleWishlist = useShopStore((s) => s.toggleWishlist);
  const addNotifyMe = useShopStore((s) => s.addNotifyMe);
  const wishlistSlugs = useShopStore((s) => s.wishlistSlugs);
  const notifyMeSlugs = useShopStore((s) => s.notifyMeSlugs);

  const [justAdded, setJustAdded] = React.useState(false);
  const [selectedSwatchIndex, setSelectedSwatchIndex] = React.useState(0);

  const isWishlisted = hydrated && wishlistSlugs.includes(product.slug);
  const isNotified = hydrated && notifyMeSlugs.includes(product.slug);
  const isSoldOut = product.stock === 0;

  const isOnSale =
    typeof product.compareAtPrice === "number" && product.compareAtPrice > product.price;
  const percentOff = isOnSale
    ? Math.round(((product.compareAtPrice! - product.price) / product.compareAtPrice!) * 100)
    : 0;

  const swatches = product.colours ?? [];
  const selectedVariant = swatches[selectedSwatchIndex] ?? product.variants?.[0]?.options[0];

  function handleAddToBag(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    if (isSoldOut) return;

    addItem({
      slug: product.slug,
      name: product.name,
      price: product.price,
      quantity: 1,
      variant: selectedVariant,
      illustration: product.illustration,
      backdrop: product.backdrop,
    });

    trackEvent({
      name: "add_to_cart",
      payload: {
        slug: product.slug,
        name: product.name,
        price: product.price,
        quantity: 1,
        variant: selectedVariant,
      },
    });

    const rect = e.currentTarget.getBoundingClientRect();
    fireMiniConfetti({
      x: (rect.left + rect.width / 2) / window.innerWidth,
      y: (rect.top + rect.height / 2) / window.innerHeight,
    });

    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1150);

    toast.success(copy.cart.addedToast(product.name));
  }

  function handleToggleWishlist(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    const added = toggleWishlist(product.slug);
    toast(added ? `Saved ${product.name} to your wishes` : `Removed ${product.name} from wishes`);
  }

  function handleNotifyMe(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    addNotifyMe(product.slug);
    toast.success(copy.shop.notifiedSaved);
  }

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1",
        isSoldOut && "opacity-85",
        className,
      )}
    >
      {/* Image Container (4:5 portrait, 12px radius, smooth zoom on hover) */}
      <div className="relative overflow-hidden rounded-[12px] bg-[#f7f4f5]">
        <Link href={`/products/${product.slug}`} className="block overflow-hidden rounded-[12px]">
          <ProductIllustration
            kind={product.illustration}
            backdrop={product.backdrop}
            alt={product.name}
            enableHoverSwap
            className="aspect-[4/5] rounded-[12px]"
          />
        </Link>

        {/* Top-left Stacked Pill Badges */}
        <div className="pointer-events-none absolute top-2.5 left-2.5 z-20 flex flex-col items-start gap-1.5">
          {isSoldOut ? (
            <span className="rounded-full bg-[#555555] px-2.5 py-[3px] text-[11px] leading-tight font-medium text-white">
              Sold Out
            </span>
          ) : (
            <>
              {product.badges.includes("New") && (
                <span className="rounded-full bg-[#fdf67c] px-2.5 py-[3px] text-[11px] leading-tight font-semibold text-[#141115]">
                  New
                </span>
              )}
              {isOnSale && (
                <span className="rounded-full bg-[#f472aa] px-2.5 py-[3px] text-[11px] leading-tight font-semibold text-white">
                  -{percentOff}%
                </span>
              )}
              {!product.badges.includes("New") &&
                !isOnSale &&
                product.badges.includes("Low stock") && (
                  <span className="rounded-full bg-[#fdf67c] px-2.5 py-[3px] text-[11px] leading-tight font-semibold text-[#141115]">
                    Last Few
                  </span>
                )}
              {!product.badges.includes("New") &&
                !isOnSale &&
                !product.badges.includes("Low stock") &&
                swatches.length >= 3 && (
                  <span className="rounded-full bg-[#fdf67c] px-2.5 py-[3px] text-[11px] leading-tight font-semibold text-[#141115]">
                    {swatches.length} Colours
                  </span>
                )}
            </>
          )}
        </div>

        {/* Wishlist Heart Button (spring press!) */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.85 }}
          onClick={handleToggleWishlist}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          aria-pressed={isWishlisted}
          className="absolute right-2.5 bottom-2.5 z-20 inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-[#ede8ea] bg-white/95 shadow-[0_3px_10px_rgba(20,17,21,0.08)] backdrop-blur-xs transition-all duration-200 hover:scale-105 hover:border-[#f472aa] lg:top-2.5 lg:bottom-auto"
        >
          <Heart
            className={cn(
              "size-4 transition-colors",
              isWishlisted ? "fill-[#f472aa] text-[#f472aa]" : "text-[#e8629c]",
            )}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </motion.button>
      </div>

      {/* Product Info */}
      <div className="mt-3.5 flex flex-1 flex-col justify-between gap-2 text-left">
        <div className="space-y-1">
          <h3 className="font-sans text-[14px] leading-[1.35] font-medium tracking-[-0.01em] text-[#141115] sm:text-[15px]">
            <Link
              href={`/products/${product.slug}`}
              className="transition-colors duration-200 hover:text-[#e8629c]"
            >
              {product.name}
            </Link>
          </h3>

          {/* Price + Anchored Circular Quick-Add Button */}
          <div className="flex min-h-[32px] items-center justify-between gap-2">
            <div className="flex flex-wrap items-baseline gap-x-2 leading-snug">
              <span
                className={cn(
                  "text-[14px] font-semibold sm:text-[15px]",
                  isOnSale ? "text-[#d93980]" : "text-[#141115]",
                )}
              >
                {formatKES(product.price)}
              </span>
              {isOnSale && (
                <span className="text-[12px] text-[#8c828f] line-through sm:text-[13px]">
                  {formatKES(product.compareAtPrice!)}
                </span>
              )}
            </div>

            {isSoldOut ? (
              <button
                type="button"
                onClick={handleNotifyMe}
                disabled={isNotified}
                aria-label={
                  isNotified ? "Restock notification saved" : `Notify me for ${product.name}`
                }
                className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#ede8ea] bg-white text-[#7b707f] transition-colors hover:border-[#f472aa] hover:text-[#f472aa] disabled:opacity-50"
              >
                {isNotified ? <Check className="size-3.5" /> : <Bell className="size-3.5" />}
              </button>
            ) : (
              <motion.button
                type="button"
                whileTap={{ scale: 0.88 }}
                onClick={handleAddToBag}
                aria-label={`Add ${product.name} to bag`}
                className={cn(
                  "inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-all duration-200",
                  justAdded
                    ? "border-[#166534] bg-[#eefbf3] text-[#166534]"
                    : "border-[#f6c8dc] bg-[#fff6f9] text-[#d93980] hover:border-[#f472aa] hover:bg-[#f472aa] hover:text-white",
                )}
              >
                {justAdded ? (
                  <Check className="size-4 stroke-[2.25]" aria-hidden="true" />
                ) : (
                  <Plus className="size-4 stroke-[2]" aria-hidden="true" />
                )}
              </motion.button>
            )}
          </div>
        </div>

        {/* Circular Colour Swatches */}
        {swatches.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            {swatches.map((colour, idx) => {
              const active = idx === selectedSwatchIndex;
              return (
                <button
                  key={colour}
                  type="button"
                  onClick={() => setSelectedSwatchIndex(idx)}
                  aria-label={`Select colour ${colour} for ${product.name}`}
                  aria-pressed={active}
                  title={colour}
                  className={cn(
                    "size-[21px] cursor-pointer rounded-full p-[2px] transition-all duration-200",
                    active
                      ? "ring-1.5 ring-[#141115]"
                      : "ring-1 ring-[#e2dade] hover:ring-[#8c828f]",
                  )}
                >
                  <span
                    className="block size-full rounded-full border border-black/5"
                    style={{ backgroundColor: resolveSwatchHex(colour) }}
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </article>
  );
}
