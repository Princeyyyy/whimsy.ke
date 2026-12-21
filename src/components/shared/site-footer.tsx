"use client";

import * as React from "react";
import Link from "next/link";
import { toast } from "sonner";
import { ChevronDown, MessageCircle, Share2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useShopStore } from "@/features/cart/store";
import { WhimsyLogo } from "@/components/shared/whimsy-logo";
import { cn } from "@/lib/utils";

function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

/**
 * Elevated Rottique-inspired Footer:
 * - Richer #ec75a7 pink background for crisp readable white typography
 * - Replaces off-brand Shopify purple button with sleek dark pill "Follow @whimsy.ke"
 * - Generous bottom clearance so the floating Chat pill never collides with payment badges
 */
export function SiteFooter() {
  const [email, setEmail] = React.useState("");
  const [subscribed, setSubscribed] = React.useState(false);
  const [openSection, setOpenSection] = React.useState<string | null>(null);
  const addNewsletterEmail = useShopStore((s) => s.addNewsletterEmail);

  function handleNewsletterSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    addNewsletterEmail(email);
    setSubscribed(true);
    setEmail("");
    toast.success("Welcome to the Whimsy.KE community! Use code WHIMSY10 for 10% off.");
  }

  function toggleSection(id: string) {
    setOpenSection((prev) => (prev === id ? null : id));
  }

  const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappRaw}`;

  return (
    <footer className="mt-20 w-full bg-[#ec75a7] pb-24 text-white lg:mt-24 lg:pb-16">
      <div className="rottique-container pt-14 pb-4 lg:pt-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Our Story */}
          <div className="space-y-4 lg:col-span-3">
            <WhimsyLogo color="white" size="sm" />
            <p className="text-[14px] leading-relaxed text-white">
              Thoughtful lifestyle essentials for your one-of-a-kind space in Nairobi.
            </p>
            <div>
              <Link
                href="/about"
                className="text-[14px] font-medium text-white italic underline decoration-white/80 underline-offset-4 transition-opacity hover:opacity-80"
              >
                Read our story
              </Link>
            </div>

            <div className="pt-1">
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[38px] items-center gap-2 rounded-full bg-[#141115] px-4.5 text-[13px] font-medium text-white transition-colors hover:bg-white hover:text-[#141115]"
              >
                <InstagramGlyph className="size-3.5" />
                <span>Follow {siteConfig.contact.instagramHandle}</span>
              </a>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex size-9 items-center justify-center rounded-full border border-white/85 text-white transition-colors hover:bg-white hover:text-[#ec75a7]"
              >
                <InstagramGlyph className="size-4" />
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex size-9 items-center justify-center rounded-full border border-white/85 text-white transition-colors hover:bg-white hover:text-[#ec75a7]"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
              </a>
              <Link
                href="/contact"
                aria-label="Contact Whimsy.KE"
                className="inline-flex size-9 items-center justify-center rounded-full border border-white/85 text-white transition-colors hover:bg-white hover:text-[#ec75a7]"
              >
                <Share2 className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Column 2: About Us */}
          <div className="border-t border-white/30 pt-4 lg:col-span-2 lg:border-t-0 lg:pt-0">
            <button
              type="button"
              onClick={() => toggleSection("about")}
              className="flex w-full cursor-pointer items-center justify-between text-left lg:pointer-events-none"
            >
              <h2 className="font-display text-[19px] font-medium text-white">Explore</h2>
              <ChevronDown
                className={cn(
                  "size-4 text-white transition-transform lg:hidden",
                  openSection === "about" && "rotate-180",
                )}
                aria-hidden="true"
              />
            </button>
            <ul
              className={cn(
                "mt-4 space-y-2.5 text-[14px] text-white lg:block",
                openSection === "about" ? "block" : "hidden",
              )}
            >
              <li>
                <Link href="/about" className="transition-opacity hover:opacity-75">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/shop" className="transition-opacity hover:opacity-75">
                  Shop All
                </Link>
              </li>
              <li>
                <Link href="/gift-builder" className="transition-opacity hover:opacity-75">
                  Gift Builder
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-opacity hover:opacity-75">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="transition-opacity hover:opacity-75">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Support */}
          <div className="border-t border-white/30 pt-4 lg:col-span-2 lg:border-t-0 lg:pt-0">
            <button
              type="button"
              onClick={() => toggleSection("support")}
              className="flex w-full cursor-pointer items-center justify-between text-left lg:pointer-events-none"
            >
              <h2 className="font-display text-[19px] font-medium text-white">Support</h2>
              <ChevronDown
                className={cn(
                  "size-4 text-white transition-transform lg:hidden",
                  openSection === "support" && "rotate-180",
                )}
                aria-hidden="true"
              />
            </button>
            <ul
              className={cn(
                "mt-4 space-y-2.5 text-[14px] text-white lg:block",
                openSection === "support" ? "block" : "hidden",
              )}
            >
              <li>
                <Link href="/track" className="transition-opacity hover:opacity-75">
                  Track My Order
                </Link>
              </li>
              <li>
                <Link href="/delivery-returns" className="transition-opacity hover:opacity-75">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="/delivery-returns" className="transition-opacity hover:opacity-75">
                  Returns &amp; Refunds
                </Link>
              </li>
              <li>
                <Link href="/faq" className="transition-opacity hover:opacity-75">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/care-guides" className="transition-opacity hover:opacity-75">
                  Care Guides
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="border-t border-white/30 pt-5 lg:col-span-5 lg:border-t-0 lg:pt-0">
            <h2 className="font-display text-[19px] font-medium text-white">
              Join the Whimsy.KE community
            </h2>
            <p className="mt-2.5 text-[14px] text-white">
              Enjoy 10% off your first order with code{" "}
              <strong className="font-semibold underline decoration-white/60 underline-offset-2">
                WHIMSY10
              </strong>
            </p>

            {subscribed ? (
              <div className="mt-5 rounded-full border border-white/80 bg-white/20 px-5 py-3 text-[14px] font-medium text-white">
                You&apos;re in! Use code <strong>WHIMSY10</strong> at checkout for 10% off.
              </div>
            ) : (
              <form
                onSubmit={handleNewsletterSubmit}
                className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  placeholder="Enter your email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-[50px] flex-1 rounded-full border border-white/80 bg-white/15 px-5 text-[14px] text-white placeholder:text-white/80 focus:border-white focus:bg-white/25 focus:outline-none"
                />
                <button
                  type="submit"
                  className="btn-shimmer h-[50px] shrink-0 cursor-pointer rounded-full bg-[#141115] px-8 text-[14px] font-semibold text-white transition-colors duration-300 hover:bg-white hover:text-[#141115]"
                >
                  Sign Up
                </button>
              </form>
            )}

            <p className="mt-3.5 text-[12.5px] text-white/95">
              Kilimani, Nairobi · {siteConfig.contact.phoneDisplay} · {siteConfig.contact.email}
            </p>
          </div>
        </div>

        {/* Bottom Bar (extra right padding on lg so floating Chat pill never covers badges!) */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/35 pt-6 text-[13px] text-white sm:flex-row lg:pr-24">
          <div className="flex flex-wrap items-center justify-center gap-3.5 sm:justify-start">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span
                aria-hidden="true"
                className="inline-block size-4 rounded-full border border-white/80"
                style={{
                  background:
                    "linear-gradient(180deg, #000000 0% 28%, #ffffff 28% 34%, #bb0000 34% 66%, #ffffff 66% 72%, #006600 72% 100%)",
                }}
              />
              <span>KES</span>
            </span>
            <span>© 2026 {siteConfig.name}</span>
            <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11.5px] font-medium text-white">
              {siteConfig.demoNotice}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {["M-Pesa", "Cash on Delivery", "VISA", "Mastercard", "Apple Pay", "Google Pay"].map(
              (method) => (
                <span
                  key={method}
                  className="inline-flex h-[24px] items-center rounded-[5px] bg-white px-2 text-[10px] font-bold tracking-tight text-[#141115]"
                >
                  {method}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
