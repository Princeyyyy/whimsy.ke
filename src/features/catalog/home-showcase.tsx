"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { toast } from "sonner";
import { ArrowRight, Check, ChevronLeft, ChevronRight, Copy, Star, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getBestsellers, getNewArrivals, getProducts, getReviews } from "@/lib/repositories";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ProductCard } from "@/components/shared/product-card";
import { HeroBanner } from "@/components/shared/hero-banner";
import { ScrollReveal, StaggerGrid, StaggerItem } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";

/** Distinct product photos so Category tiles never duplicate cards right above them */
const CATEGORY_TILES = [
  {
    slug: "bags",
    label: "Bags & Pouches",
    imageSrc: "/products/hover-pink-tote.jpg",
    href: "/shop?category=bags",
  },
  {
    slug: "home-tableware",
    label: "Home & Tableware",
    imageSrc: "/products/hover-wall-frame.jpg",
    href: "/shop?category=home-tableware",
  },
  {
    slug: "paper-goods",
    label: "Paper Goods",
    imageSrc: "/products/paper-goods-category.jpg",
    href: "/shop?category=paper-goods",
  },
  {
    slug: "gifting",
    label: "Gifts & Craft",
    imageSrc: "/products/hover-makeup-pouch.jpg",
    href: "/shop?category=gifting",
  },
];

const EDITORIAL_SPLITS = [
  {
    id: "ceramics",
    eyebrow: "Home & Table",
    title: "Thoughtful ceramics",
    accent: "for your table",
    subtitle: "Hand-glazed stoneware & sculptural pieces crafted for quiet mornings and hosting.",
    cta: "Shop Tableware",
    href: "/shop?category=home-tableware",
    imageSrc: "/products/hover-cereal-bowl.jpg",
    imageSide: "left" as const,
  },
  {
    id: "bags",
    eyebrow: "Bags & Carry",
    title: "Carry your everyday",
    accent: "essentials softly",
    subtitle: "Pastel shoulder bags, organic canvas totes & puffy pouches made for daily rhythm.",
    cta: "Shop Bags",
    href: "/shop?category=bags",
    imageSrc: "/products/hover-mini-tote.jpg",
    imageSide: "right" as const,
  },
  {
    id: "desk",
    eyebrow: "Paper & Desk",
    title: "Quiet rituals &",
    accent: "desk objects",
    subtitle: "Linen dot-grid journals, scented candles & tactile companions for focused mornings.",
    cta: "Shop Stationery",
    href: "/shop?category=paper-goods",
    imageSrc: "/products/hover-journal.jpg",
    imageSide: "left" as const,
  },
  {
    id: "gifting",
    eyebrow: "Curated Gifting",
    title: "A little gift for",
    accent: "someone you love",
    subtitle: "Curate a custom box in 3 steps — wrapped in tissue paper with a bespoke note card.",
    cta: "Build a Gift Set",
    href: "/gift-builder",
    imageSrc: "/products/hover-tea-set.jpg",
    imageSide: "right" as const,
  },
];

function useCarouselDots(api: ReturnType<typeof useEmblaCarousel>[1]) {
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [snapCount, setSnapCount] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;
    const onSelect = () => setSelectedIndex(api.selectedScrollSnap());
    const onReInit = () => {
      setSnapCount(api.scrollSnapList().length);
      setSelectedIndex(api.selectedScrollSnap());
    };
    onReInit();
    api.on("select", onSelect);
    api.on("reInit", onReInit);
    return () => {
      api.off("select", onSelect);
      api.off("reInit", onReInit);
    };
  }, [api]);

  return { selectedIndex, snapCount };
}

export function HomeShowcase() {
  const mostLoved = React.useMemo(() => getBestsellers(8), []);
  const bundleSave = React.useMemo(() => {
    const all = getProducts();
    return all
      .filter(
        (p) =>
          p.stock > 0 &&
          (typeof p.compareAtPrice === "number" ||
            p.categorySlug === "gifting" ||
            p.tags.includes("bundle")),
      )
      .slice(0, 4);
  }, []);
  const trendingNow = React.useMemo(() => getNewArrivals(8), []);
  const reviews = React.useMemo(() => getReviews().slice(0, 8), []);

  const [mostLovedRef, mostLovedApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
  });
  const mostLovedDots = useCarouselDots(mostLovedApi);

  const [trendingRef, trendingApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
  });
  const trendingDots = useCarouselDots(trendingApi);

  const [reviewsRef, reviewsApi] = useEmblaCarousel({
    align: "start",
    loop: true,
  });

  // Non-intrusive promo modal opened via the right-edge "10% OFF" tab (no blocking popup on load!)
  const [welcomeOpen, setWelcomeOpen] = React.useState(false);
  const [tabVisible, setTabVisible] = React.useState(true);
  const [copiedCode, setCopiedCode] = React.useState(false);

  function handleCopyPromo() {
    navigator.clipboard?.writeText(siteConfig.promoCodes.WHIMSY10.code);
    setCopiedCode(true);
    toast.success("Copied code WHIMSY10! Use it at checkout for 10% off.");
  }

  return (
    <div className="w-full max-w-full overflow-x-clip bg-white">
      {/* 1. ANIMATED BOUTIQUE HERO */}
      <HeroBanner />

      {/* 2. MOST LOVED (with crisp desktop prev/next arrows + scroll reveal) */}
      <section aria-labelledby="home-most-loved" className="mt-14 lg:mt-20">
        <div className="rottique-container">
          <ScrollReveal className="mb-7 flex items-end justify-between gap-4 lg:mb-9">
            <div>
              <p className="mb-1 text-[12px] font-semibold tracking-[0.08em] text-[#e8629c] uppercase">
                Bestsellers
              </p>
              <h2
                id="home-most-loved"
                className="font-display text-[28px] leading-[1.15] font-medium tracking-[-0.02em] text-[#141115] lg:text-[36px]"
              >
                Most Loved
              </h2>
            </div>

            <div className="hidden items-center gap-2 lg:flex">
              <button
                type="button"
                onClick={() => mostLovedApi?.scrollPrev()}
                aria-label="Previous most loved products"
                className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#ede8ea] bg-white text-[#141115] transition-colors hover:border-[#f472aa] hover:text-[#e8629c]"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => mostLovedApi?.scrollNext()}
                aria-label="Next most loved products"
                className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#ede8ea] bg-white text-[#141115] transition-colors hover:border-[#f472aa] hover:text-[#e8629c]"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <div className="overflow-hidden" ref={mostLovedRef}>
              <div className="-ml-4 flex lg:-ml-7">
                {mostLoved.map((product) => (
                  <div
                    key={product.slug}
                    className="min-w-0 shrink-0 grow-0 basis-1/2 pl-4 lg:basis-1/4 lg:pl-7"
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {mostLovedDots.snapCount > 1 && (
            <div className="mt-6 flex items-center justify-center gap-1.5 lg:hidden">
              {Array.from({ length: mostLovedDots.snapCount }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Go to Most Loved slide ${idx + 1}`}
                  onClick={() => mostLovedApi?.scrollTo(idx)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    mostLovedDots.selectedIndex === idx ? "w-5 bg-[#f472aa]" : "w-2 bg-[#e2dade]",
                  )}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. BUNDLE & SAVE */}
      <section aria-labelledby="home-bundle-save" className="mt-14 lg:mt-24">
        <div className="rottique-container">
          <ScrollReveal className="mb-7 flex items-end justify-between gap-4 lg:mb-9">
            <div>
              <p className="mb-1 text-[12px] font-semibold tracking-[0.08em] text-[#e8629c] uppercase">
                Special Value
              </p>
              <h2
                id="home-bundle-save"
                className="font-display text-[28px] leading-[1.15] font-medium tracking-[-0.02em] text-[#141115] lg:text-[36px]"
              >
                Bundle &amp; Save
              </h2>
            </div>
            <Link
              href="/collections/sale"
              className="group hidden items-center gap-1 text-[14px] font-medium text-[#141115] transition-colors hover:text-[#e8629c] sm:inline-flex"
            >
              <span>View all</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </ScrollReveal>

          <StaggerGrid className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-7">
            {bundleSave.map((product) => (
              <StaggerItem key={product.slug}>
                <ProductCard product={product} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. SHOP BY CATEGORY (distinct photos, smooth hover reveal) */}
      <section aria-labelledby="home-categories" className="mt-14 lg:mt-24">
        <div className="rottique-container">
          <ScrollReveal className="mb-7 lg:mb-9">
            <p className="mb-1 text-[12px] font-semibold tracking-[0.08em] text-[#e8629c] uppercase">
              Browse
            </p>
            <h2
              id="home-categories"
              className="font-display text-[28px] leading-[1.15] font-medium tracking-[-0.02em] text-[#141115] lg:text-[36px]"
            >
              Shop by Category
            </h2>
          </ScrollReveal>

          <StaggerGrid className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-7">
            {CATEGORY_TILES.map((tile) => (
              <StaggerItem key={tile.slug}>
                <Link
                  href={tile.href}
                  className="group relative block aspect-square overflow-hidden rounded-[14px] bg-[#f6f4f5]"
                >
                  <Image
                    src={tile.imageSrc}
                    alt={tile.label}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
                  <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-2 sm:right-5 sm:bottom-5 sm:left-5">
                    <span className="font-display text-[17px] font-medium text-white sm:text-[20px]">
                      {tile.label}
                    </span>
                    <span className="inline-flex size-8 -translate-x-2 items-center justify-center rounded-full bg-white/90 text-[#141115] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                      <ArrowRight className="size-3.5" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. TRENDING NOW (carousel + arrows) */}
      <section aria-labelledby="home-trending" className="mt-14 lg:mt-24">
        <div className="rottique-container">
          <ScrollReveal className="mb-7 flex items-end justify-between gap-4 lg:mb-9">
            <div>
              <p className="mb-1 text-[12px] font-semibold tracking-[0.08em] text-[#e8629c] uppercase">
                Just In
              </p>
              <h2
                id="home-trending"
                className="font-display text-[28px] leading-[1.15] font-medium tracking-[-0.02em] text-[#141115] lg:text-[36px]"
              >
                Trending Now
              </h2>
            </div>

            <div className="hidden items-center gap-2 lg:flex">
              <button
                type="button"
                onClick={() => trendingApi?.scrollPrev()}
                aria-label="Previous trending products"
                className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#ede8ea] bg-white text-[#141115] transition-colors hover:border-[#f472aa] hover:text-[#e8629c]"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => trendingApi?.scrollNext()}
                aria-label="Next trending products"
                className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#ede8ea] bg-white text-[#141115] transition-colors hover:border-[#f472aa] hover:text-[#e8629c]"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <div className="overflow-hidden" ref={trendingRef}>
              <div className="-ml-4 flex lg:-ml-7">
                {trendingNow.map((product) => (
                  <div
                    key={product.slug}
                    className="min-w-0 shrink-0 grow-0 basis-1/2 pl-4 lg:basis-1/4 lg:pl-7"
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {trendingDots.snapCount > 1 && (
            <div className="mt-6 flex items-center justify-center gap-1.5 lg:hidden">
              {Array.from({ length: trendingDots.snapCount }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Go to Trending Now slide ${idx + 1}`}
                  onClick={() => trendingApi?.scrollTo(idx)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    trendingDots.selectedIndex === idx ? "w-5 bg-[#f472aa]" : "w-2 bg-[#e2dade]",
                  )}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 6–9. FLUSH SEAMLESS 50/50 EDITORIAL SPLIT BLOCKS */}
      <div className="mt-16 space-y-6 lg:mt-24 lg:space-y-10">
        {EDITORIAL_SPLITS.map((block) => (
          <section key={block.id} aria-labelledby={`split-${block.id}`}>
            <div className="rottique-container">
              <ScrollReveal>
                <div className="grid grid-cols-1 overflow-hidden rounded-[16px] bg-[#fff6f9] lg:grid-cols-2">
                  {/* Image Half (flush edge-to-edge!) */}
                  <div
                    className={cn(
                      "order-1 overflow-hidden",
                      block.imageSide === "right" ? "lg:order-2" : "lg:order-1",
                    )}
                  >
                    <Link
                      href={block.href}
                      className="group relative block aspect-square size-full overflow-hidden lg:aspect-[5/5.2] lg:min-h-[560px] xl:min-h-[640px]"
                    >
                      <Image
                        src={block.imageSrc}
                        alt={`${block.title} ${block.accent}`}
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                    </Link>
                  </div>

                  {/* Blush Editorial Text Panel (flush edge-to-edge!) */}
                  <div
                    className={cn(
                      "order-2 flex flex-col items-center justify-center bg-[#fff6f9] px-8 py-14 text-center sm:px-14 lg:px-16 lg:py-20",
                      block.imageSide === "right" ? "lg:order-1" : "lg:order-2",
                    )}
                  >
                    <span className="mb-3 text-[12px] font-semibold tracking-[0.1em] text-[#e8629c] uppercase">
                      {block.eyebrow}
                    </span>
                    <h2
                      id={`split-${block.id}`}
                      className="font-display max-w-md text-[30px] leading-[1.12] font-medium tracking-[-0.02em] text-[#141115] sm:text-[38px] lg:text-[42px]"
                    >
                      {block.title}{" "}
                      <span className="block font-medium text-[#d93980] italic">
                        {block.accent}
                      </span>
                    </h2>
                    <p className="mt-4 max-w-sm text-[15px] leading-[1.7] text-[#594e5c]">
                      {block.subtitle}
                    </p>
                    <Link
                      href={block.href}
                      className="btn-shimmer group mt-8 inline-flex h-[48px] items-center justify-center gap-2 rounded-full bg-[#e8629c] px-9 text-[14px] font-semibold text-white shadow-[0_8px_22px_rgba(232,98,156,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#dc4c8c]"
                    >
                      <span>{block.cta}</span>
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </section>
        ))}
      </div>

      {/* 10. REVIEWS CAROUSEL (left-aligned Fraunces heading consistent with page!) */}
      <section aria-labelledby="home-reviews" className="mt-16 lg:mt-24">
        <div className="rottique-container">
          <ScrollReveal className="mb-6 flex items-end justify-between gap-4 lg:mb-8">
            <div>
              <p className="mb-1 text-[12px] font-semibold tracking-[0.08em] text-[#e8629c] uppercase">
                Verified Love
              </p>
              <h2
                id="home-reviews"
                className="font-display text-[28px] leading-[1.15] font-medium tracking-[-0.02em] text-[#141115] lg:text-[36px]"
              >
                Our Community&apos;s Reviews
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => reviewsApi?.scrollPrev()}
                aria-label="Previous review"
                className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#ede8ea] bg-white text-[#e8629c] transition-colors hover:border-[#f472aa] hover:bg-[#fff6f9]"
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => reviewsApi?.scrollNext()}
                aria-label="Next review"
                className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#ede8ea] bg-white text-[#e8629c] transition-colors hover:border-[#f472aa] hover:bg-[#fff6f9]"
              >
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <div className="overflow-hidden py-4" ref={reviewsRef}>
              <div className="-ml-5 flex items-stretch lg:-ml-7">
                {reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="min-w-0 shrink-0 grow-0 basis-full pl-5 md:basis-1/2 lg:pl-7"
                  >
                    <article className="shadow-review flex h-full min-h-[176px] flex-col justify-between rounded-[14px] border border-[#f5edf0] bg-white p-6 transition-transform duration-300 hover:-translate-y-0.5 sm:p-7">
                      <div>
                        <div
                          className="mb-3 flex items-center gap-1"
                          aria-label={`${rev.rating} out of 5 stars`}
                        >
                          {Array.from({ length: rev.rating }).map((_, idx) => (
                            <span
                              key={idx}
                              className="inline-flex size-[18px] items-center justify-center rounded-[3px] bg-[#f26ba4]"
                            >
                              <Star className="size-3 fill-white text-white" aria-hidden="true" />
                            </span>
                          ))}
                        </div>

                        <h3 className="font-display text-[17px] leading-snug font-medium text-[#141115]">
                          {rev.title}
                        </h3>
                        <p className="mt-1.5 line-clamp-3 text-[14px] leading-[1.65] text-[#594e5c]">
                          {rev.comment}
                        </p>
                      </div>

                      <p className="mt-4 text-[13.5px] font-semibold text-[#141115]">
                        {rev.authorName}{" "}
                        <span className="font-normal text-[#8c828f]">· {rev.location}</span>
                      </p>
                    </article>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 11. WHIMSY PROMISE TRUST STRIP (bespoke SVG spot illustrations) */}
      <section aria-label="Our promises" className="mt-16 lg:mt-24">
        <div className="rottique-container">
          <ScrollReveal>
            <div className="grid grid-cols-2 gap-4 rounded-[16px] bg-[#fff6f9] p-6 sm:p-8 lg:grid-cols-4 lg:gap-8">
              {[
                {
                  icon: "/ui/delivery-rider.svg",
                  title: "Same-Day Nairobi",
                  sub: "Fast rider dispatch before 2 PM & 1–2 day Kenya courier",
                },
                {
                  icon: "/ui/safe-wrap.svg",
                  title: "Safe Ceramic Wrap",
                  sub: "Protective honeycomb packing for every stoneware piece",
                },
                {
                  icon: "/ui/note-card.svg",
                  title: "Handwritten Note",
                  sub: "Complimentary letterpress card & pastel tissue option",
                },
                {
                  icon: "/ui/easy-returns.svg",
                  title: "14-Day Easy Returns",
                  sub: "Hassle-free exchanges & WhatsApp customer care",
                },
              ].map((item) => (
                <div key={item.title} className="flex flex-col items-center gap-2.5 text-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.icon} alt="" className="size-16 object-contain sm:size-[72px]" />
                  <h3 className="font-display text-[17px] font-medium text-[#141115]">
                    {item.title}
                  </h3>
                  <p className="max-w-[200px] text-[13px] leading-relaxed text-[#594e5c]">
                    {item.sub}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SLEEK RIGHT-EDGE "10% OFF" VERTICAL TAB (non-intrusive!) */}
      {tabVisible && (
        <div className="fixed top-1/2 right-0 z-20 hidden -translate-y-1/2 flex-col items-center overflow-hidden rounded-l-[10px] bg-[#ec75a7] text-white shadow-[0_6px_22px_rgba(236,117,167,0.35)] md:flex">
          <button
            type="button"
            onClick={() => setTabVisible(false)}
            aria-label="Dismiss discount tab"
            className="flex size-8 cursor-pointer items-center justify-center border-b border-white/25 text-white/85 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setWelcomeOpen(true)}
            className="cursor-pointer px-2 py-4 text-[11.5px] font-semibold tracking-[0.12em] text-white uppercase transition-opacity [writing-mode:vertical-rl] hover:opacity-90"
          >
            10% OFF
          </button>
        </div>
      )}

      {/* WELCOME OFFER MODAL (only opens on click — never blocks the hero!) */}
      <Dialog open={welcomeOpen} onOpenChange={setWelcomeOpen}>
        <DialogContent className="rounded-[18px] border border-[#ede8ea] bg-white text-center sm:max-w-md">
          <DialogHeader className="text-center sm:text-center">
            <span className="mx-auto mb-2 inline-flex rounded-full bg-[#fdf67c] px-3 py-1 text-[12px] font-semibold text-[#141115]">
              Welcome Gift
            </span>
            <DialogTitle className="font-display text-[28px] font-medium text-[#141115]">
              10% Off Your First Order
            </DialogTitle>
            <DialogDescription className="pt-1 text-[14px] text-[#594e5c]">
              Use code <strong className="text-[#141115]">WHIMSY10</strong> at checkout for 10% off
              — delivered across Kenya.
            </DialogDescription>
          </DialogHeader>

          <div className="my-2 flex items-center justify-between rounded-[12px] border border-dashed border-[#f472aa] bg-[#fff6f9] p-4">
            <div className="text-left">
              <span className="block text-[11px] font-semibold tracking-wider text-[#8c828f] uppercase">
                Promo Code
              </span>
              <span className="font-display text-[22px] font-semibold tracking-wider text-[#141115]">
                {siteConfig.promoCodes.WHIMSY10.code}
              </span>
            </div>
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={handleCopyPromo}
              className="focus-visible:ring-0 focus-visible:outline-none"
            >
              {copiedCode ? (
                <>
                  <Check className="size-4" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="size-4" />
                  <span>Copy Code</span>
                </>
              )}
            </Button>
          </div>

          <Button
            type="button"
            variant="dark"
            size="md"
            onClick={() => setWelcomeOpen(false)}
            className="w-full"
          >
            Continue Shopping
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
