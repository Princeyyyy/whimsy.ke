"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const SHORT_ANNOUNCEMENTS = [
  "Free delivery in Kenya over KES 3,000",
  "10% off first order · Code WHIMSY10",
  "Same-day Nairobi dispatch before 2 PM",
] as const;

/**
 * Crisp single-line animated announcement bar (#ec75a7 pink for strong contrast).
 */
export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  const count = SHORT_ANNOUNCEMENTS.length;

  useEffect(() => {
    if (dismissed || count <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % count);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [dismissed, count]);

  if (dismissed) return null;

  return (
    <div
      role="region"
      aria-label="Store announcements"
      className="relative z-40 flex h-[38px] w-full items-center justify-center bg-[#ec75a7] px-9 text-center text-white sm:h-[40px] sm:px-12"
    >
      <div className="mx-auto flex w-full max-w-[50rem] items-center justify-center gap-2 sm:gap-7">
        <button
          type="button"
          onClick={() => setIndex((prev) => (prev - 1 + count) % count)}
          aria-label="Previous announcement"
          className="inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/15 hover:text-white"
        >
          <ChevronLeft className="size-3.5" aria-hidden="true" />
        </button>

        <div className="relative h-5 min-w-0 flex-1 overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              aria-live="polite"
              className="truncate text-[11.5px] leading-5 font-medium tracking-[0.01em] text-white sm:text-[13px]"
            >
              {SHORT_ANNOUNCEMENTS[index]}
            </motion.p>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={() => setIndex((prev) => (prev + 1) % count)}
          aria-label="Next announcement"
          className="inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/15 hover:text-white"
        >
          <ChevronRight className="size-3.5" aria-hidden="true" />
        </button>
      </div>

      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement bar"
        className="absolute top-1/2 right-2.5 inline-flex size-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/15 hover:text-white sm:right-4"
      >
        <X className="size-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
