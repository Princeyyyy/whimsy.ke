"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Drawer } from "vaul";
import { ChevronDown, Gift, Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { getProductBySlug } from "@/lib/repositories";
import { useHydrated, useShopStore } from "@/features/cart/store";
import { ProductIllustration } from "@/illustrations/product-illustrations";
import { WhimsyLogo } from "@/components/shared/whimsy-logo";
import { cn } from "@/lib/utils";
import { formatKES } from "@/lib/formatters";

export function SiteHeader() {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const items = useShopStore((s) => s.items);
  const wishlistSlugs = useShopStore((s) => s.wishlistSlugs);
  const bagBounceTick = useShopStore((s) => s.bagBounceTick);
  const setBagOpen = useShopStore((s) => s.setBagOpen);
  const setSearchOpen = useShopStore((s) => s.setSearchOpen);

  const [openMenu, setOpenMenu] = React.useState<"bags" | "stationery" | "gifts" | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const totalBagCount = hydrated ? items.reduce((sum, item) => sum + item.quantity, 0) : 0;
  const wishlistCount = hydrated ? wishlistSlugs.length : 0;

  const [lastPathname, setLastPathname] = React.useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpenMenu(null);
    setMobileMenuOpen(false);
  }

  const featuredBag = getProductBySlug("blush-shoulder-bag");
  const featuredJournal = getProductBySlug("dotty-journal");
  const featuredGift = getProductBySlug("little-joy-gift-bundle");

  const navLinkClass =
    "relative text-[14px] font-medium whitespace-nowrap text-[#141115] transition-colors duration-200 hover:text-[#e8629c] after:absolute after:-bottom-0.5 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#f472aa] after:transition-all after:duration-300 hover:after:w-full";

  return (
    <header
      className={cn(
        "sticky top-0 z-30 w-full max-w-full border-b transition-all duration-300",
        scrolled
          ? "border-[#ede8ea] bg-white/90 shadow-[0_6px_24px_rgba(20,17,21,0.05)] backdrop-blur-md"
          : "border-[#ede8ea] bg-white",
      )}
      onMouseLeave={() => setOpenMenu(null)}
    >
      <div className="rottique-container relative flex h-[64px] items-center justify-between gap-2 lg:h-[74px] lg:gap-4">
        {/* MOBILE LEFT: Hamburger */}
        <div className="flex items-center lg:hidden">
          <Drawer.Root open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <Drawer.Trigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#141115] transition-colors hover:bg-[#fff6f9]"
              >
                <Menu className="size-5" strokeWidth={1.75} />
              </button>
            </Drawer.Trigger>
            <Drawer.Portal>
              <Drawer.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px]" />
              <Drawer.Content
                aria-describedby={undefined}
                className="fixed right-0 bottom-0 left-0 z-50 flex max-h-[86dvh] flex-col rounded-t-[20px] border-t border-[#ede8ea] bg-white outline-none"
              >
                <div className="mx-auto mt-3 h-1 w-12 shrink-0 rounded-full bg-[#e2dade]" />
                <div className="flex items-center justify-between border-b border-[#ede8ea] px-5 py-4">
                  <Drawer.Title>
                    <WhimsyLogo size="sm" />
                  </Drawer.Title>
                  <Drawer.Close asChild>
                    <button
                      type="button"
                      aria-label="Close navigation menu"
                      className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-[#ede8ea] text-[#141115]"
                    >
                      <X className="size-4" />
                    </button>
                  </Drawer.Close>
                </div>

                <div className="overflow-y-auto px-5 py-5 pb-10">
                  <nav className="space-y-0.5">
                    {[
                      { label: "Shop All", href: "/shop" },
                      { label: "New In", href: "/collections/new-arrivals" },
                      { label: "Bestsellers", href: "/collections/bestsellers" },
                      { label: "Bags", href: "/shop?category=bags" },
                      { label: "Home & Tableware", href: "/shop?category=home-tableware" },
                      { label: "On the Go", href: "/shop?category=on-the-go" },
                      { label: "Paper Goods", href: "/shop?category=paper-goods" },
                      { label: "Beauty & Hobbies", href: "/shop?category=beauty-hobbies" },
                      { label: "Gifting", href: "/shop?category=gifting" },
                      { label: "Gift Builder (Save 10%)", href: "/gift-builder" },
                      { label: "Track Order", href: "/track" },
                      { label: "Saved Items", href: "/wishlist" },
                    ].map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="flex items-center justify-between border-b border-[#f6f4f5] py-3 text-[15px] font-medium text-[#141115] transition-colors hover:text-[#e8629c]"
                      >
                        <span>{link.label}</span>
                        <span className="text-[#a096a3]">→</span>
                      </Link>
                    ))}
                  </nav>

                  <div className="mt-6 grid grid-cols-2 gap-3">
                    {CATEGORIES.slice(0, 4).map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/shop?category=${cat.slug}`}
                        className="group relative aspect-square overflow-hidden rounded-[12px] bg-[#f6f4f5]"
                      >
                        <ProductIllustration
                          kind={cat.illustration}
                          backdrop={cat.backdrop}
                          alt={cat.name}
                          className="aspect-square size-full rounded-[12px]"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-2.5">
                          <span className="text-[13px] font-semibold text-white">
                            {cat.shortName}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </Drawer.Content>
            </Drawer.Portal>
          </Drawer.Root>
        </div>

        {/* BRAND LOGO */}
        <div className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0">
          <Link
            href="/"
            aria-label="Whimsy.KE Home"
            className="inline-flex items-center py-1 transition-transform duration-200 hover:scale-[1.03]"
          >
            <WhimsyLogo size="md" />
          </Link>
        </div>

        {/* DESKTOP CENTER: 7 clean single-row nav links */}
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex xl:gap-8">
          <Link href="/shop" className={navLinkClass}>
            Shop All
          </Link>
          <Link href="/collections/new-arrivals" className={navLinkClass}>
            New In
          </Link>

          {/* Bags dropdown */}
          <div className="relative" onMouseEnter={() => setOpenMenu("bags")}>
            <Link
              href="/shop?category=bags"
              className={cn(
                "inline-flex items-center gap-1 py-2 text-[14px] font-medium whitespace-nowrap text-[#141115] transition-colors hover:text-[#e8629c]",
                openMenu === "bags" && "text-[#e8629c]",
              )}
            >
              <span>Bags</span>
              <ChevronDown
                className={cn(
                  "size-3.5 transition-transform duration-200",
                  openMenu === "bags" && "rotate-180",
                )}
                aria-hidden="true"
              />
            </Link>
            <AnimatePresence>
              {openMenu === "bags" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute top-full left-1/2 z-50 w-[440px] -translate-x-1/2 pt-3"
                >
                  <div className="grid grid-cols-12 gap-4 rounded-[14px] border border-[#ede8ea] bg-white p-5 shadow-[0_18px_42px_rgba(20,17,21,0.1)]">
                    <div className="col-span-6 space-y-2.5">
                      <p className="text-[11px] font-semibold tracking-wider text-[#8c828f] uppercase">
                        Bags &amp; Carry
                      </p>
                      <Link
                        href="/shop?category=bags"
                        className="block text-[14px] text-[#141115] transition-colors hover:text-[#e8629c]"
                      >
                        All Bags &amp; Pouches
                      </Link>
                      <Link
                        href="/shop?category=on-the-go"
                        className="block text-[14px] text-[#141115] transition-colors hover:text-[#e8629c]"
                      >
                        On the Go Essentials
                      </Link>
                      <Link
                        href="/shop?category=beauty-hobbies"
                        className="block text-[14px] text-[#141115] transition-colors hover:text-[#e8629c]"
                      >
                        Beauty &amp; Cosmetic Pouches
                      </Link>
                    </div>
                    {featuredBag && (
                      <Link
                        href={`/products/${featuredBag.slug}`}
                        className="group col-span-6 block"
                      >
                        <ProductIllustration
                          kind={featuredBag.illustration}
                          backdrop={featuredBag.backdrop}
                          alt={featuredBag.name}
                          className="aspect-square rounded-[10px] transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <p className="mt-2 text-[13px] font-medium text-[#141115] group-hover:text-[#e8629c]">
                          {featuredBag.name}
                        </p>
                        <p className="text-[12px] text-[#594e5c]">{formatKES(featuredBag.price)}</p>
                      </Link>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link href="/shop?category=home-tableware" className={navLinkClass}>
            Home &amp; Table
          </Link>

          {/* Stationery dropdown */}
          <div className="relative" onMouseEnter={() => setOpenMenu("stationery")}>
            <Link
              href="/shop?category=paper-goods"
              className={cn(
                "inline-flex items-center gap-1 py-2 text-[14px] font-medium whitespace-nowrap text-[#141115] transition-colors hover:text-[#e8629c]",
                openMenu === "stationery" && "text-[#e8629c]",
              )}
            >
              <span>Stationery</span>
              <ChevronDown
                className={cn(
                  "size-3.5 transition-transform duration-200",
                  openMenu === "stationery" && "rotate-180",
                )}
                aria-hidden="true"
              />
            </Link>
            <AnimatePresence>
              {openMenu === "stationery" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute top-full left-1/2 z-50 w-[440px] -translate-x-1/2 pt-3"
                >
                  <div className="grid grid-cols-12 gap-4 rounded-[14px] border border-[#ede8ea] bg-white p-5 shadow-[0_18px_42px_rgba(20,17,21,0.1)]">
                    <div className="col-span-6 space-y-2.5">
                      <p className="text-[11px] font-semibold tracking-wider text-[#8c828f] uppercase">
                        Paper &amp; Desk
                      </p>
                      <Link
                        href="/shop?category=paper-goods"
                        className="block text-[14px] text-[#141115] transition-colors hover:text-[#e8629c]"
                      >
                        Journals &amp; Paper Goods
                      </Link>
                      <Link
                        href="/shop?mood=desk-besties"
                        className="block text-[14px] text-[#141115] transition-colors hover:text-[#e8629c]"
                      >
                        Desk &amp; Focus Edit
                      </Link>
                      <Link
                        href="/shop?category=beauty-hobbies"
                        className="block text-[14px] text-[#141115] transition-colors hover:text-[#e8629c]"
                      >
                        Hobbies &amp; Craft Kits
                      </Link>
                    </div>
                    {featuredJournal && (
                      <Link
                        href={`/products/${featuredJournal.slug}`}
                        className="group col-span-6 block"
                      >
                        <ProductIllustration
                          kind={featuredJournal.illustration}
                          backdrop={featuredJournal.backdrop}
                          alt={featuredJournal.name}
                          className="aspect-square rounded-[10px] transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <p className="mt-2 text-[13px] font-medium text-[#141115] group-hover:text-[#e8629c]">
                          {featuredJournal.name}
                        </p>
                        <p className="text-[12px] text-[#594e5c]">
                          {formatKES(featuredJournal.price)}
                        </p>
                      </Link>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Gifts dropdown */}
          <div className="relative" onMouseEnter={() => setOpenMenu("gifts")}>
            <Link
              href="/shop?category=gifting"
              className={cn(
                "inline-flex items-center gap-1 py-2 text-[14px] font-medium whitespace-nowrap text-[#141115] transition-colors hover:text-[#e8629c]",
                openMenu === "gifts" && "text-[#e8629c]",
              )}
            >
              <span>Gifts</span>
              <ChevronDown
                className={cn(
                  "size-3.5 transition-transform duration-200",
                  openMenu === "gifts" && "rotate-180",
                )}
                aria-hidden="true"
              />
            </Link>
            <AnimatePresence>
              {openMenu === "gifts" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute top-full left-1/2 z-50 w-[440px] -translate-x-1/2 pt-3"
                >
                  <div className="grid grid-cols-12 gap-4 rounded-[14px] border border-[#ede8ea] bg-white p-5 shadow-[0_18px_42px_rgba(20,17,21,0.1)]">
                    <div className="col-span-6 space-y-2.5">
                      <p className="text-[11px] font-semibold tracking-wider text-[#8c828f] uppercase">
                        Curated Gifting
                      </p>
                      <Link
                        href="/collections/sets-and-bundles"
                        className="block text-[14px] text-[#141115] transition-colors hover:text-[#e8629c]"
                      >
                        Sets &amp; Bundles
                      </Link>
                      <Link
                        href="/collections/gifts-under-1000"
                        className="block text-[14px] text-[#141115] transition-colors hover:text-[#e8629c]"
                      >
                        Gifts Under KES 1,000
                      </Link>
                      <Link
                        href="/collections/gifts-under-2000"
                        className="block text-[14px] text-[#141115] transition-colors hover:text-[#e8629c]"
                      >
                        Gifts Under KES 2,000
                      </Link>
                      <Link
                        href="/collections/sale"
                        className="block text-[14px] font-medium text-[#be2669] hover:text-[#141115]"
                      >
                        Special Value Sale
                      </Link>
                    </div>
                    {featuredGift && (
                      <Link
                        href={`/products/${featuredGift.slug}`}
                        className="group col-span-6 block"
                      >
                        <ProductIllustration
                          kind={featuredGift.illustration}
                          backdrop={featuredGift.backdrop}
                          alt={featuredGift.name}
                          className="aspect-square rounded-[10px] transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <p className="mt-2 text-[13px] font-medium text-[#141115] group-hover:text-[#e8629c]">
                          {featuredGift.name}
                        </p>
                        <p className="text-[12px] text-[#594e5c]">
                          {formatKES(featuredGift.price)}
                        </p>
                      </Link>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/gift-builder"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#fff0f6] px-3.5 py-1.5 text-[13.5px] font-medium whitespace-nowrap text-[#be2669] transition-colors duration-200 hover:bg-[#f472aa] hover:text-white"
          >
            <Gift className="size-3.5" aria-hidden="true" />
            <span>Gift Builder</span>
          </Link>
        </nav>

        {/* RIGHT UTILITY CLUSTER */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <div
            aria-label="Currency: Kenyan Shilling"
            className="hidden items-center gap-1.5 pr-1 text-[13px] font-medium text-[#141115] xl:flex"
          >
            <span
              aria-hidden="true"
              className="inline-flex size-4.5 items-center justify-center rounded-full border border-[#ede8ea]"
              style={{
                background:
                  "linear-gradient(180deg, #000000 0% 28%, #ffffff 28% 34%, #bb0000 34% 66%, #ffffff 66% 72%, #006600 72% 100%)",
              }}
            />
            <span>KES</span>
          </div>

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search collection (Ctrl+K)"
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-[#141115] transition-colors hover:bg-[#fff6f9] hover:text-[#e8629c]"
          >
            <Search className="size-[19px]" strokeWidth={1.75} aria-hidden="true" />
          </button>

          <Link
            href="/track"
            aria-label="Track order"
            className="hidden size-9 items-center justify-center rounded-full text-[#141115] transition-colors hover:bg-[#fff6f9] hover:text-[#e8629c] lg:inline-flex"
          >
            <User className="size-[19px]" strokeWidth={1.75} aria-hidden="true" />
          </Link>

          <Link
            href="/wishlist"
            aria-label={`Saved items (${wishlistCount})`}
            className="relative hidden size-9 items-center justify-center rounded-full text-[#141115] transition-colors hover:bg-[#fff6f9] hover:text-[#e8629c] lg:inline-flex"
          >
            <Heart className="size-[19px]" strokeWidth={1.75} aria-hidden="true" />
            <span className="absolute -top-0.5 -right-0.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#f472aa] px-1 text-[10px] leading-none font-semibold text-white">
              {wishlistCount}
            </span>
          </Link>

          <motion.button
            type="button"
            onClick={() => setBagOpen(true)}
            aria-label={`Open shopping bag (${totalBagCount} items)`}
            key={bagBounceTick}
            animate={bagBounceTick > 0 ? { scale: [1, 1.2, 0.94, 1] } : undefined}
            transition={{ duration: 0.35 }}
            className="relative inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-[#141115] transition-colors hover:bg-[#fff6f9] hover:text-[#e8629c]"
          >
            <ShoppingBag className="size-[19px]" strokeWidth={1.75} aria-hidden="true" />
            <span
              aria-live="polite"
              className="absolute -top-0.5 -right-0.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#f472aa] px-1 text-[10px] leading-none font-semibold text-white"
            >
              {totalBagCount}
            </span>
          </motion.button>
        </div>
      </div>
    </header>
  );
}
