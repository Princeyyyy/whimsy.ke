"use client";

import * as React from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { toast } from "sonner";
import {
  Bell,
  Check,
  ChevronRight,
  Heart,
  Maximize2,
  MessageCircle,
  Minus,
  Plus,
  Star,
} from "lucide-react";
import type { CustomerReview, Product } from "@/data/types";
import { copy } from "@/config/i18n";
import { siteConfig } from "@/config/site";
import { formatKES } from "@/lib/formatters";
import { getProductsBySlugs } from "@/lib/repositories";
import { fireMiniConfetti } from "@/lib/confetti";
import { useHydrated, useShopStore } from "@/features/cart/store";
import { trackEvent } from "@/lib/analytics";
import { ProductIllustration, type IllustrationView } from "@/illustrations/product-illustrations";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/controls";
import { Textarea } from "@/components/ui/input";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ProductCard, resolveSwatchHex } from "@/components/shared/product-card";
import { cn } from "@/lib/utils";

const GALLERY_VIEWS: { view: IllustrationView; label: string }[] = [
  { view: "main", label: "Studio View" },
  { view: "variant", label: "Alternate Colourway" },
  { view: "detail", label: "Close-up Detail" },
  { view: "lifestyle", label: "Styled Scene" },
];

export interface ProductDetailViewProps {
  product: Product;
  reviews: CustomerReview[];
  pairsWellWith: Product[];
}

/**
 * Rottique 1-to-1 Product Detail Page:
 * - Left: Vertical narrow thumbnail rail beside large main image + circular zoom icon top-right
 * - Right: H1 + circular wishlist button, 5 pink boxed stars + review count, bold price,
 *   circular colour swatches, rectangular style option pills (#111 active),
 *   pill quantity stepper (- 1 +) beside full-width pink pill Add to Bag button,
 *   bordered Frequently Bought Together bundle card directly below
 */
export function ProductDetailView({ product, reviews, pairsWellWith }: ProductDetailViewProps) {
  const hydrated = useHydrated();
  const addItem = useShopStore((s) => s.addItem);
  const toggleWishlist = useShopStore((s) => s.toggleWishlist);
  const addRecentlyViewed = useShopStore((s) => s.addRecentlyViewed);
  const addNotifyMe = useShopStore((s) => s.addNotifyMe);
  const wishlistSlugs = useShopStore((s) => s.wishlistSlugs);
  const recentlyViewedSlugs = useShopStore((s) => s.recentlyViewedSlugs);
  const notifyMeSlugs = useShopStore((s) => s.notifyMeSlugs);

  const [selectedOptions, setSelectedOptions] = React.useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    product.variants?.forEach((group) => {
      if (group.options[0]) {
        initial[group.name] = group.options[0];
      }
    });
    return initial;
  });

  const [quantity, setQuantity] = React.useState(1);
  const [isGift, setIsGift] = React.useState(false);
  const [giftNote, setGiftNote] = React.useState("");
  const [activeSlide, setActiveSlide] = React.useState(0);
  const [zoomOpen, setZoomOpen] = React.useState(false);

  // Frequently Bought Together state (current product + first 2 pairsWellWith)
  const bundleItems = React.useMemo(
    () => [product, ...pairsWellWith.slice(0, 2)],
    [product, pairsWellWith],
  );
  const [checkedBundleSlugs, setCheckedBundleSlugs] = React.useState<string[]>(() =>
    bundleItems.map((b) => b.slug),
  );

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  React.useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setActiveSlide(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  React.useEffect(() => {
    addRecentlyViewed(product.slug);
    trackEvent({
      name: "view_item",
      payload: {
        slug: product.slug,
        name: product.name,
        price: product.price,
        category: product.category,
      },
    });
  }, [product, addRecentlyViewed]);

  const isWishlisted = hydrated && wishlistSlugs.includes(product.slug);
  const isNotified = hydrated && notifyMeSlugs.includes(product.slug);
  const isSoldOut = product.stock === 0;
  const isOnSale =
    typeof product.compareAtPrice === "number" && product.compareAtPrice > product.price;

  const variantSummary = Object.values(selectedOptions).join(" / ");

  const recentlyViewedProducts = React.useMemo(() => {
    if (!hydrated) return [];
    return getProductsBySlugs(recentlyViewedSlugs.filter((s) => s !== product.slug)).slice(0, 4);
  }, [hydrated, recentlyViewedSlugs, product.slug]);

  const selectedBundleProducts = bundleItems.filter((b) => checkedBundleSlugs.includes(b.slug));
  const bundleCompareTotal = selectedBundleProducts.reduce((sum, b) => sum + b.price, 0);
  const bundleDiscountedTotal =
    selectedBundleProducts.length >= 2 ? Math.round(bundleCompareTotal * 0.9) : bundleCompareTotal;

  function handleAddToBag(e?: React.MouseEvent<HTMLButtonElement>) {
    if (isSoldOut) return;
    if (e) {
      const rect = e.currentTarget.getBoundingClientRect();
      fireMiniConfetti({
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight,
      });
    }
    addItem({
      slug: product.slug,
      name: product.name,
      price: product.price,
      quantity,
      variant: variantSummary || undefined,
      giftNote: isGift && giftNote.trim() ? giftNote.trim() : undefined,
      illustration: product.illustration,
      backdrop: product.backdrop,
    });
    trackEvent({
      name: "add_to_cart",
      payload: {
        slug: product.slug,
        name: product.name,
        price: product.price,
        quantity,
        variant: variantSummary || undefined,
      },
    });
    toast.success(copy.cart.addedToast(`${quantity}× ${product.name}`));
  }

  function handleAddBundle() {
    if (selectedBundleProducts.length === 0) return;
    for (const item of selectedBundleProducts) {
      addItem({
        slug: item.slug,
        name: item.name,
        price: item.price,
        quantity: 1,
        variant: item.variants?.[0]?.options[0],
        illustration: item.illustration,
        backdrop: item.backdrop,
      });
    }
    fireMiniConfetti();
    toast.success(`Added ${selectedBundleProducts.length} items to your bag!`);
  }

  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappRaw}?text=${encodeURIComponent(
    `Hujambo Whimsy.KE! I'd love to order ${quantity}× ${product.name}${
      variantSummary ? ` (${variantSummary})` : ""
    } — ${formatKES(product.price * quantity)}.`,
  )}`;

  const currentGalleryView = GALLERY_VIEWS[activeSlide] ?? GALLERY_VIEWS[0]!;

  return (
    <div className="w-full max-w-full bg-white pb-24 lg:pb-16">
      <div className="rottique-container pt-6 lg:pt-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-1.5 text-[13px] text-[#777777]"
        >
          <Link href="/" className="hover:text-black">
            Home
          </Link>
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <Link href="/shop" className="hover:text-black">
            Shop
          </Link>
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <Link href={`/shop?category=${product.categorySlug}`} className="hover:text-black">
            {product.category}
          </Link>
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <span className="text-black" aria-current="page">
            {product.name}
          </span>
        </nav>

        {/* Main 2-Column Product Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
          {/* LEFT: Vertical Thumbnail Rail + Main Image */}
          <div className="flex flex-col-reverse gap-3 sm:flex-row lg:col-span-6 lg:items-start">
            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-2.5 sm:flex sm:w-[68px] sm:shrink-0 sm:flex-col">
              {GALLERY_VIEWS.map((g, idx) => (
                <button
                  key={g.view}
                  type="button"
                  onClick={() => emblaApi?.scrollTo(idx)}
                  aria-label={`View ${g.label}`}
                  className={cn(
                    "cursor-pointer overflow-hidden rounded-[6px] border p-0.5 transition-all",
                    activeSlide === idx
                      ? "border-[#111111]"
                      : "border-[#ebebeb] opacity-75 hover:opacity-100",
                  )}
                >
                  <ProductIllustration
                    kind={product.illustration}
                    view={g.view}
                    backdrop={product.backdrop}
                    alt={g.label}
                    className="aspect-square rounded-[4px]"
                  />
                </button>
              ))}
            </div>

            {/* Main Image with Zoom Button */}
            <div className="relative flex-1 overflow-hidden rounded-[10px]">
              <div className="overflow-hidden rounded-[10px]" ref={emblaRef}>
                <div className="flex">
                  {GALLERY_VIEWS.map((g) => (
                    <div key={g.view} className="min-w-0 shrink-0 grow-0 basis-full">
                      <ProductIllustration
                        kind={product.illustration}
                        view={g.view}
                        backdrop={product.backdrop}
                        alt={`${product.name} — ${g.label}`}
                        className="aspect-[4/5] rounded-[10px]"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label="Expand product image"
                className="absolute top-3 right-3 inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-[#ebebeb] bg-white/95 text-black shadow-sm transition-transform hover:scale-105"
              >
                <Maximize2 className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* RIGHT: Details, Swatches, Pills, Qty + Add to Bag, Bundle Card */}
          <div className="space-y-5 lg:col-span-6">
            <div>
              <div className="flex items-start justify-between gap-4">
                <h1 className="font-display text-[28px] leading-[1.15] font-semibold tracking-[-0.034em] text-black lg:text-[32px]">
                  {product.name}
                </h1>
                <button
                  type="button"
                  onClick={() => {
                    const added = toggleWishlist(product.slug);
                    toast(
                      added
                        ? `Saved ${product.name} to your wishes`
                        : `Removed ${product.name} from wishes`,
                    );
                  }}
                  aria-label={isWishlisted ? "Remove from wishlist" : "Save to wishlist"}
                  className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#ebebeb] bg-white text-black transition-colors hover:border-[#f982b3]"
                >
                  <Heart
                    className={cn(
                      "size-4",
                      isWishlisted ? "fill-[#f982b3] text-[#f982b3]" : "text-black",
                    )}
                    strokeWidth={1.75}
                  />
                </button>
              </div>

              {/* 5 Pink Stars + Review Count */}
              <a href="#product-reviews" className="mt-2 inline-flex items-center gap-2">
                <span className="inline-flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className="inline-flex size-[15px] items-center justify-center rounded-[2px] bg-[#f876aa]"
                    >
                      <Star className="size-2.5 fill-white text-white" aria-hidden="true" />
                    </span>
                  ))}
                </span>
                <span className="text-[13px] text-[#555555] underline-offset-4 hover:underline">
                  {product.reviewCount} reviews
                </span>
              </a>

              {/* Price */}
              <div className="mt-3 flex items-baseline gap-2.5">
                <span
                  className={cn(
                    "font-display text-[22px] font-semibold",
                    isOnSale ? "text-[#e64c8e]" : "text-black",
                  )}
                >
                  {formatKES(product.price)}
                </span>
                {isOnSale && (
                  <span className="text-[16px] text-[#888888] line-through">
                    {formatKES(product.compareAtPrice!)}
                  </span>
                )}
              </div>
            </div>

            {/* Variants: Colour as circular swatches, others as rectangular pills */}
            {product.variants && product.variants.length > 0 && (
              <div className="space-y-4">
                {product.variants.map((group) => {
                  const isColour = group.name === "Colour";
                  return (
                    <div key={group.name}>
                      <p className="mb-2.5 text-[14px] text-[#555555]">
                        {group.name}:{" "}
                        <strong className="font-semibold text-black">
                          {selectedOptions[group.name]}
                        </strong>
                      </p>
                      <div className="flex flex-wrap gap-2.5">
                        {group.options.map((opt) => {
                          const active = selectedOptions[group.name] === opt;
                          if (isColour) {
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() =>
                                  setSelectedOptions((prev) => ({ ...prev, [group.name]: opt }))
                                }
                                title={opt}
                                aria-label={`Select colour ${opt}`}
                                aria-pressed={active}
                                className={cn(
                                  "size-8 cursor-pointer rounded-full p-[3px] transition-all",
                                  active
                                    ? "ring-1 ring-[#111111]"
                                    : "ring-1 ring-[#e5e5e5] hover:ring-[#999999]",
                                )}
                              >
                                <span
                                  className="block size-full rounded-full border border-black/5"
                                  style={{ backgroundColor: resolveSwatchHex(opt) }}
                                />
                              </button>
                            );
                          }

                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() =>
                                setSelectedOptions((prev) => ({ ...prev, [group.name]: opt }))
                              }
                              aria-pressed={active}
                              className={cn(
                                "h-[40px] cursor-pointer rounded-[4px] px-5 text-[14px] font-medium transition-colors",
                                active
                                  ? "bg-[#111111] text-white"
                                  : "bg-[#f5f5f5] text-[#111111] hover:bg-[#ebebeb]",
                              )}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Quantity Stepper + Full-Width Pink Pill Add to Bag */}
            <div className="flex items-center gap-3 pt-1">
              {!isSoldOut && (
                <div className="inline-flex h-[50px] shrink-0 items-center rounded-[30px] bg-[#f5f5f5] px-1">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full text-black transition-colors hover:bg-[#ebebeb]"
                  >
                    <Minus className="size-4" />
                  </button>
                  <span className="min-w-8 text-center text-[15px] font-medium text-black">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                    className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full text-black transition-colors hover:bg-[#ebebeb]"
                  >
                    <Plus className="size-4" />
                  </button>
                </div>
              )}

              {isSoldOut ? (
                <Button
                  type="button"
                  variant="dark"
                  size="lg"
                  disabled={isNotified}
                  onClick={() => {
                    addNotifyMe(product.slug);
                    toast.success(copy.shop.notifiedSaved);
                  }}
                  className="h-[50px] flex-1"
                >
                  {isNotified ? (
                    <>
                      <Check className="size-4" />
                      <span>Notification Saved</span>
                    </>
                  ) : (
                    <>
                      <Bell className="size-4" />
                      <span>Notify Me When Restocked</span>
                    </>
                  )}
                </Button>
              ) : (
                <button
                  type="button"
                  onClick={handleAddToBag}
                  className="font-display h-[50px] flex-1 cursor-pointer rounded-[30px] bg-[#f982b3] px-8 text-[15px] font-medium text-white transition-colors duration-300 hover:bg-[#f568a3]"
                >
                  Add to Bag
                </button>
              )}
            </div>

            {/* Frequently Bought Together Card (exact Rottique layout) */}
            {bundleItems.length >= 2 && (
              <div className="rounded-[10px] border border-[#ebebeb] bg-white p-5">
                <h2 className="font-display mb-4 text-[16px] font-semibold text-black">
                  Frequently bought together
                </h2>

                <div className="mb-4 flex items-center justify-center gap-3">
                  {bundleItems.map((item, idx) => (
                    <React.Fragment key={item.slug}>
                      {idx > 0 && (
                        <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-[#e5e5e5] text-[#555555]">
                          <Plus className="size-3.5" aria-hidden="true" />
                        </span>
                      )}
                      <Link
                        href={`/products/${item.slug}`}
                        className="size-16 shrink-0 overflow-hidden rounded-[8px] border border-[#f0f0f0] sm:size-20"
                      >
                        <ProductIllustration
                          kind={item.illustration}
                          backdrop={item.backdrop}
                          alt={item.name}
                          className="aspect-square size-full rounded-[8px]"
                        />
                      </Link>
                    </React.Fragment>
                  ))}
                </div>

                <div className="mb-3 flex items-end justify-between text-[14px]">
                  <div>
                    <p className="font-semibold text-black">Total</p>
                    <p className="text-[12px] text-[#777777]">
                      {selectedBundleProducts.length >= 2
                        ? "Includes 10% bundle pairing savings."
                        : "Selected items will be added to bag."}
                    </p>
                  </div>
                  <div className="text-right">
                    {selectedBundleProducts.length >= 2 && (
                      <p className="text-[12px] text-[#888888] line-through">
                        {formatKES(bundleCompareTotal)}
                      </p>
                    )}
                    <p className="font-display text-[16px] font-semibold text-black">
                      {formatKES(bundleDiscountedTotal)}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAddBundle}
                  disabled={selectedBundleProducts.length === 0}
                  className="font-display mb-4 h-[44px] w-full cursor-pointer rounded-[30px] bg-[#f982b3] text-[14px] font-medium text-white transition-colors hover:bg-[#f568a3] disabled:opacity-50"
                >
                  Add bundle to bag
                </button>

                <div className="space-y-2.5 border-t border-[#f0f0f0] pt-3">
                  {bundleItems.map((item) => {
                    const checked = checkedBundleSlugs.includes(item.slug);
                    return (
                      <div
                        key={item.slug}
                        className="flex items-center justify-between gap-2 text-[13px]"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <Checkbox
                            id={`fbt-${item.slug}`}
                            checked={checked}
                            onCheckedChange={(val) => {
                              setCheckedBundleSlugs((prev) =>
                                val
                                  ? [...prev, item.slug]
                                  : prev.filter((slug) => slug !== item.slug),
                              );
                            }}
                          />
                          <label
                            htmlFor={`fbt-${item.slug}`}
                            className="cursor-pointer truncate text-black"
                          >
                            {item.slug === product.slug ? `This item: ${item.name}` : item.name}
                          </label>
                        </div>
                        <span className="shrink-0 font-semibold text-black">
                          {formatKES(item.price)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Optional Gift Note */}
            <div className="rounded-[10px] bg-[#fff8f8] p-4">
              <div className="flex items-center gap-3">
                <Checkbox
                  id="product-is-gift"
                  checked={isGift}
                  onCheckedChange={(checked) => setIsGift(Boolean(checked))}
                />
                <label
                  htmlFor="product-is-gift"
                  className="cursor-pointer text-[14px] font-medium text-black"
                >
                  This is a gift (add complimentary handwritten note card)
                </label>
              </div>
              {isGift && (
                <div className="mt-3">
                  <Textarea
                    id="product-gift-note"
                    rows={2}
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                    placeholder="Write your message for the card..."
                    className="min-h-20"
                  />
                </div>
              )}
            </div>

            {/* WhatsApp Quick Order */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-[30px] border border-[#ebebeb] bg-white text-[14px] font-medium text-black transition-colors hover:border-[#111111]"
            >
              <MessageCircle className="size-4 text-[#16a34a]" aria-hidden="true" />
              <span>Order via WhatsApp ({siteConfig.contact.phoneDisplay})</span>
            </a>

            {/* Hairline Accordions */}
            <Accordion type="single" collapsible defaultValue="description">
              <AccordionItem value="description">
                <AccordionTrigger>Description</AccordionTrigger>
                <AccordionContent>{product.longDescription}</AccordionContent>
              </AccordionItem>
              <AccordionItem value="details">
                <AccordionTrigger>Dimensions & Materials</AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-1.5">
                    <li>
                      <strong className="text-black">Size:</strong> {product.details.size}
                    </li>
                    <li>
                      <strong className="text-black">Material:</strong> {product.details.material}
                    </li>
                    <li>
                      <strong className="text-black">Care:</strong> {product.details.care}
                    </li>
                  </ul>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="delivery">
                <AccordionTrigger>Shipping & Returns</AccordionTrigger>
                <AccordionContent>
                  Same-day rider delivery in Nairobi (KES 200–350) and 1–2 day courier across Kenya
                  (KES 450). Free delivery on orders over{" "}
                  <strong className="text-black">
                    {formatKES(siteConfig.freeDeliveryThreshold)}
                  </strong>
                  . Unused items may be returned within 14 days.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>

        {/* REVIEWS */}
        <section
          id="product-reviews"
          className="mt-[60px] border-t border-[#ebebeb] pt-12 lg:mt-[80px]"
        >
          <div className="mb-8 text-center">
            <h2 className="font-display text-[26px] font-semibold tracking-[-0.034em] text-black lg:text-[32px]">
              Customer Reviews
            </h2>
            <p className="mt-1.5 text-[14px] text-[#555555]">
              {product.rating.toFixed(1)} out of 5 based on {product.reviewCount} reviews
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((rev) => (
              <article
                key={rev.id}
                className="shadow-review flex flex-col justify-between rounded-[10px] bg-white p-6"
              >
                <div>
                  <div className="mb-3 flex items-center gap-0.5">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <span
                        key={idx}
                        className="inline-flex size-[17px] items-center justify-center rounded-[2px] bg-[#f876aa]"
                      >
                        <Star className="size-2.5 fill-white text-white" aria-hidden="true" />
                      </span>
                    ))}
                  </div>
                  <h3 className="font-display text-[15px] font-semibold text-black">{rev.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[#444444]">{rev.comment}</p>
                </div>
                <p className="mt-4 text-[13px] font-semibold text-black">
                  {rev.authorName}{" "}
                  <span className="font-normal text-[#777777]">· {rev.location}</span>
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* PAIRS WELL WITH */}
        <section className="mt-[60px] lg:mt-[80px]">
          <h2 className="font-display mb-6 text-[26px] font-semibold tracking-[-0.034em] text-black lg:mb-8 lg:text-[32px]">
            You May Also Like
          </h2>
          <div className="grid grid-cols-2 gap-x-[15px] gap-y-8 lg:grid-cols-4 lg:gap-x-[30px]">
            {pairsWellWith.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>

        {/* RECENTLY VIEWED */}
        {recentlyViewedProducts.length > 0 && (
          <section className="mt-[60px] lg:mt-[80px]">
            <h2 className="font-display mb-6 text-[26px] font-semibold tracking-[-0.034em] text-black lg:mb-8 lg:text-[32px]">
              Recently Viewed
            </h2>
            <div className="grid grid-cols-2 gap-x-[15px] gap-y-8 lg:grid-cols-4 lg:gap-x-[30px]">
              {recentlyViewedProducts.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Zoom Lightbox Dialog */}
      <Dialog open={zoomOpen} onOpenChange={setZoomOpen}>
        <DialogContent className="max-w-2xl rounded-[12px] border border-[#ebebeb] bg-white p-3">
          <DialogTitle className="sr-only">{product.name} enlarged view</DialogTitle>
          <ProductIllustration
            kind={product.illustration}
            view={currentGalleryView.view}
            backdrop={product.backdrop}
            alt={product.name}
            className="aspect-square rounded-[8px]"
          />
        </DialogContent>
      </Dialog>

      {/* Sticky Mobile Add-to-Bag Bar */}
      {!isSoldOut && (
        <div className="fixed right-0 bottom-16 left-0 z-20 flex items-center justify-between gap-3 border-t border-[#ebebeb] bg-white/95 px-4 py-2.5 backdrop-blur-md lg:hidden">
          <div className="min-w-0">
            <p className="truncate text-[13px] font-semibold text-black">{product.name}</p>
            <p className="text-[14px] font-semibold text-[#e64c8e]">
              {formatKES(product.price * quantity)}
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddToBag}
            className="font-display h-[42px] shrink-0 cursor-pointer rounded-[30px] bg-[#f982b3] px-6 text-[14px] font-medium text-white"
          >
            Add to Bag
          </button>
        </div>
      )}
    </div>
  );
}
