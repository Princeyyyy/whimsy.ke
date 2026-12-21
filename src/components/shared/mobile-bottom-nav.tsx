"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, MessageCircle, Search, ShoppingBag, Store } from "lucide-react";
import { useHydrated, useShopStore } from "@/features/cart/store";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Floating WhatsApp Chat:
 * - Compact circular icon on mobile so it never obscures product card prices
 * - Sleek dark pill on desktop positioned safely in the bottom-right corner
 */
export function MobileBottomNavAndWhatsApp() {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const items = useShopStore((s) => s.items);
  const setBagOpen = useShopStore((s) => s.setBagOpen);
  const setSearchOpen = useShopStore((s) => s.setSearchOpen);

  const totalBagCount = hydrated ? items.reduce((sum, item) => sum + item.quantity, 0) : 0;

  const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappRaw}?text=${encodeURIComponent(
    "Hujambo Whimsy.KE! I'm browsing your collection and had a question.",
  )}`;

  return (
    <>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Whimsy.KE on WhatsApp"
        className="fixed right-3.5 bottom-[76px] z-30 inline-flex size-11 items-center justify-center rounded-full bg-[#141115] text-white shadow-[0_8px_22px_rgba(20,17,21,0.22)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#2d2630] lg:right-5 lg:bottom-5 lg:h-[42px] lg:w-auto lg:gap-2 lg:rounded-full lg:px-4"
      >
        <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
        <span className="hidden text-[13.5px] font-medium lg:inline">Chat</span>
      </a>

      {/* Mobile Bottom Nav */}
      <nav
        aria-label="Mobile quick navigation"
        className="pb-safe fixed right-0 bottom-0 left-0 z-30 border-t border-[#ede8ea] bg-white/95 backdrop-blur-md lg:hidden"
      >
        <div className="mx-auto grid h-16 max-w-md grid-cols-4 items-center px-2">
          <Link
            href="/"
            className={cn(
              "flex min-h-12 flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors",
              pathname === "/" ? "text-[#e8629c]" : "text-[#594e5c] hover:text-[#141115]",
            )}
          >
            <Home className="size-5" strokeWidth={1.75} aria-hidden="true" />
            <span>Home</span>
          </Link>

          <Link
            href="/shop"
            className={cn(
              "flex min-h-12 flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors",
              pathname.startsWith("/shop") || pathname.startsWith("/collections")
                ? "text-[#e8629c]"
                : "text-[#594e5c] hover:text-[#141115]",
            )}
          >
            <Store className="size-5" strokeWidth={1.75} aria-hidden="true" />
            <span>Shop</span>
          </Link>

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex min-h-12 flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#594e5c] transition-colors hover:text-[#141115]"
          >
            <Search className="size-5" strokeWidth={1.75} aria-hidden="true" />
            <span>Search</span>
          </button>

          <button
            type="button"
            onClick={() => setBagOpen(true)}
            className="relative flex min-h-12 flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#141115] transition-colors"
          >
            <div className="relative">
              <ShoppingBag className="size-5" strokeWidth={1.75} aria-hidden="true" />
              {totalBagCount > 0 && (
                <span className="absolute -top-1.5 -right-2.5 flex size-[17px] items-center justify-center rounded-full bg-[#f472aa] text-[10px] font-semibold text-white">
                  {totalBagCount}
                </span>
              )}
            </div>
            <span>Bag</span>
          </button>
        </div>
      </nav>
    </>
  );
}
