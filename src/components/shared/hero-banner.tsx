"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";

/**
 * Elevated Boutique Editorial Hero:
 * - Soft dreamy blush-pink woven backdrop with subtle ambient glow orbs & gentle scroll parallax
 * - Flawless centerpiece gift note card with floating satin bow (zero clipping on ANY viewport!)
 * - Crisp Fraunces editorial serif + animated shimmer CTA
 */
export function HeroBanner() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  return (
    <section
      ref={sectionRef}
      aria-label="Featured gift collection"
      className="relative flex min-h-[470px] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#ffe4ef] via-[#fbd4e5] to-[#f8bdd6] px-4 py-14 sm:min-h-[540px] lg:min-h-[600px] xl:min-h-[640px]"
    >
      {/* Subtle Parallax Knit/Heart Texture + Dreamy Glow Orbs */}
      <motion.div
        aria-hidden="true"
        style={{ y: bgY }}
        className="pointer-events-none absolute -inset-10"
      >
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='72' height='72' viewBox='0 0 72 72' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ea75a7' fill-opacity='0.14'%3E%3Cpath d='M18 22c-2.5-3.2-7-1.6-7 1.8 0 3.4 7 6.8 7 6.8s7-3.4 7-6.8c0-3.4-4.5-5-7-1.8zm36 36c-2.5-3.2-7-1.6-7 1.8 0 3.4 7 6.8 7 6.8s7-3.4 7-6.8c0-3.4-4.5-5-7-1.8z'/%3E%3Ccircle cx='54' cy='18' r='1.6'/%3E%3Ccircle cx='18' cy='54' r='1.6'/%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="absolute -top-20 left-1/4 size-[420px] rounded-full bg-white/45 blur-[80px]" />
        <div className="absolute right-1/4 -bottom-24 size-[460px] rounded-full bg-[#f472aa]/25 blur-[90px]" />
      </motion.div>

      {/* Soft Floating Ambient Sparkles */}
      <motion.span
        aria-hidden="true"
        animate={{ opacity: [0.45, 0.95, 0.45], scale: [0.95, 1.15, 0.95] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-[18%] left-[24%] hidden text-xl text-white md:block"
      >
        ✦
      </motion.span>
      <motion.span
        aria-hidden="true"
        animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.18, 1] }}
        transition={{ duration: 5, delay: 1.2, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-[23%] bottom-[22%] hidden text-2xl text-white md:block"
      >
        ✧
      </motion.span>

      {/* Centerpiece Boutique Editorial Card (zero clipping, crisp Fraunces + soft glass frame) */}
      <motion.div
        style={{ y: cardY }}
        initial={{ opacity: 0, y: 22, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mx-auto w-full max-w-[360px] sm:max-w-[540px] lg:max-w-[590px]"
      >
        {/* Subtle Decorative Offset Card Layer Behind */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -rotate-2 rounded-[26px] bg-white/50 shadow-[0_16px_40px_rgba(190,65,120,0.14)] backdrop-blur-xs"
        />

        {/* Decorative Vector Satin Ribbon Bow perched on top-right corner */}
        <motion.img
          src="/brand/hero-satin-bow.svg"
          alt=""
          aria-hidden="true"
          animate={{ rotate: [10, 14, 10], y: [0, -3, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-8 -right-6 z-30 w-24 drop-shadow-[0_10px_20px_rgba(190,65,120,0.2)] select-none sm:-top-11 sm:-right-10 sm:w-32"
        />

        {/* Main Cream Cardstock Panel */}
        <div className="relative overflow-hidden rounded-[26px] border border-white/90 bg-gradient-to-b from-[#fffdfa] to-[#fff5f8] px-6 py-10 text-center shadow-[0_24px_60px_rgba(180,60,115,0.2)] sm:px-12 sm:py-12">
          {/* Official Brand Emblem Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="mx-auto mb-3 flex size-16 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-[#f1f1c2] shadow-[0_8px_20px_rgba(190,65,120,0.16)] sm:size-[72px]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/logo-cream.svg?v=2"
              alt="Whimsy.KE logo"
              className="size-full object-cover"
            />
          </motion.div>

          {/* Delicate Top Pink Eyebrow Pill */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-[#fff0f6] px-3.5 py-1 text-[12px] font-medium tracking-wide text-[#c92d6f]"
          >
            <Sparkles className="size-3.5" aria-hidden="true" />
            <span>Curated Lifestyle &amp; Gifts · Nairobi</span>
          </motion.div>

          {/* Editorial Headline in Fraunces (with soft italic pink accent!) */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[36px] leading-[1.06] font-medium tracking-[-0.025em] text-[#141115] sm:text-[50px] lg:text-[58px]"
          >
            Little things,
            <span className="mt-1 block font-semibold text-[#df5390] italic">big smiles.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="mx-auto mt-4 max-w-md text-[14px] leading-[1.65] text-[#594e5c] sm:text-[15px]"
          >
            Thoughtful ceramics, pastel carry goods, quiet stationery &amp; signature gift boxes
            delivered across Kenya.
          </motion.p>

          {/* Dual Actions: Shimmer Primary Pill + Refined Text Link */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42 }}
            className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-5"
          >
            <Link
              href="/collections/sets-and-bundles"
              className="btn-shimmer group inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#e8629c] px-8 text-[14px] font-semibold tracking-[0.04em] text-white uppercase shadow-[0_10px_24px_rgba(232,98,156,0.34)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#dc4c8c] hover:shadow-[0_14px_30px_rgba(220,76,140,0.38)] sm:w-auto"
            >
              <span>Shop Gifts</span>
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/shop"
              className="group inline-flex h-[44px] items-center gap-1.5 text-[14px] font-medium text-[#141115] underline decoration-[#e8629c]/50 underline-offset-4 transition-colors hover:text-[#be2669]"
            >
              <span>Explore Collection</span>
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
