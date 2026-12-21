"use client";

import * as React from "react";
import { Drawer } from "vaul";
import { parseAsBoolean, parseAsInteger, parseAsString, useQueryStates } from "nuqs";
import { RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import { copy } from "@/config/i18n";
import { formatKES } from "@/lib/formatters";
import { getCategories, getMoodTiles, getProducts } from "@/lib/repositories";
import type { CategorySlug, MoodSlug, Product } from "@/data/types";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/badge";
import { Label } from "@/components/ui/input";
import { Checkbox, Slider } from "@/components/ui/controls";
import { ProductCard } from "@/components/shared/product-card";

const COLOUR_FILTERS = [
  { id: "all", label: "All Colours" },
  { id: "blush", label: "Blush Pink" },
  { id: "lavender", label: "Lavender" },
  { id: "mint", label: "Mint" },
  { id: "butter", label: "Butter Yellow" },
  { id: "cream", label: "Cream" },
] as const;

const PAGE_SIZE = 16;

export interface ShopCatalogProps {
  initialProducts?: Product[];
  heading?: string;
  subheading?: string;
  badgeText?: string;
  lockedCollectionSlug?: string;
}

/**
 * Rottique 1-to-1 Collection Page:
 * - Centered H1 heading
 * - Clean toolbar row: pink pill "Filter" drawer trigger left, "Sort by:" dropdown right
 * - Full-width 4-column desktop / 2-column mobile product grid (30px / 15px gaps)
 * - "View More" pagination button
 */
export function ShopCatalog({
  initialProducts,
  heading = "Shop All",
  subheading,
}: ShopCatalogProps) {
  const categories = React.useMemo(() => getCategories(), []);
  const moods = React.useMemo(() => getMoodTiles(), []);

  const [filters, setFilters] = useQueryStates(
    {
      category: parseAsString.withDefault("all"),
      mood: parseAsString.withDefault("all"),
      colour: parseAsString.withDefault("all"),
      maxPrice: parseAsInteger.withDefault(3500),
      inStock: parseAsBoolean.withDefault(false),
      q: parseAsString.withDefault(""),
      sort: parseAsString.withDefault("featured"),
    },
    { shallow: true },
  );

  const [filterDrawerOpen, setFilterDrawerOpen] = React.useState(false);
  const [visibleCount, setVisibleCount] = React.useState(PAGE_SIZE);

  const filteredProducts = React.useMemo(() => {
    const base = getProducts({
      category: filters.category as CategorySlug | "all",
      mood: filters.mood as MoodSlug | "all",
      colour: filters.colour,
      maxPrice: filters.maxPrice,
      inStockOnly: filters.inStock,
      query: filters.q,
      sort: filters.sort as "featured" | "price-asc" | "price-desc" | "rating" | "newest",
    });

    if (!initialProducts) return base;
    const allowedSlugs = new Set(initialProducts.map((p) => p.slug));
    return base.filter((p) => allowedSlugs.has(p.slug));
  }, [filters, initialProducts]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  function handleResetFilters() {
    void setFilters({
      category: "all",
      mood: "all",
      colour: "all",
      maxPrice: 3500,
      inStock: false,
      q: "",
      sort: "featured",
    });
    setVisibleCount(PAGE_SIZE);
  }

  const activeFilterCount = [
    filters.category !== "all",
    filters.mood !== "all",
    filters.colour !== "all",
    filters.maxPrice < 3500,
    filters.inStock,
    filters.q.trim().length > 0,
  ].filter(Boolean).length;

  const filterControls = (
    <div className="space-y-6">
      <div>
        <Label htmlFor="shop-search-input">Keyword Search</Label>
        <div className="flex min-h-[46px] w-full items-center gap-2.5 rounded-[30px] border border-[#ebebeb] bg-white px-4 py-2 transition-colors focus-within:border-[#f982b3]">
          <Search className="size-4 shrink-0 text-[#888888]" aria-hidden="true" />
          <input
            id="shop-search-input"
            type="text"
            value={filters.q}
            onChange={(e) => {
              void setFilters({ q: e.target.value });
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder="Mug, tote, heart..."
            className="min-w-0 flex-1 bg-transparent text-[14px] text-black outline-none placeholder:text-[#888888]"
          />
          {filters.q.length > 0 && (
            <button
              type="button"
              onClick={() => void setFilters({ q: "" })}
              aria-label="Clear search keyword"
              className="inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#f5f5f5] text-black hover:bg-[#ebebeb]"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>
      </div>

      <div>
        <p className="font-display mb-2.5 text-[14px] font-semibold text-black">Category</p>
        <div className="flex flex-wrap gap-2">
          <Chip
            selected={filters.category === "all"}
            onClick={() => {
              void setFilters({ category: "all" });
              setVisibleCount(PAGE_SIZE);
            }}
          >
            All
          </Chip>
          {categories.map((cat) => (
            <Chip
              key={cat.slug}
              selected={filters.category === cat.slug}
              onClick={() => {
                void setFilters({ category: cat.slug });
                setVisibleCount(PAGE_SIZE);
              }}
            >
              {cat.shortName}
            </Chip>
          ))}
        </div>
      </div>

      <div>
        <p className="font-display mb-2.5 text-[14px] font-semibold text-black">Shop by Edit</p>
        <div className="flex flex-wrap gap-2">
          <Chip selected={filters.mood === "all"} onClick={() => void setFilters({ mood: "all" })}>
            All Edits
          </Chip>
          {moods.map((m) => (
            <Chip
              key={m.slug}
              selected={filters.mood === m.slug}
              onClick={() => {
                void setFilters({ mood: m.slug });
                setVisibleCount(PAGE_SIZE);
              }}
            >
              {m.title}
            </Chip>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="font-display text-[14px] font-semibold text-black">Max Price</span>
          <span className="rounded-[15px] bg-[#fdf67c] px-2.5 py-0.5 text-[12px] font-medium text-[#202020]">
            Up to {formatKES(filters.maxPrice)}
          </span>
        </div>
        <Slider
          value={[filters.maxPrice]}
          onValueChange={(vals) => void setFilters({ maxPrice: vals[0] ?? 3500 })}
          min={250}
          max={3500}
          step={50}
        />
        <div className="flex justify-between text-[12px] text-[#777777]">
          <span>KES 250</span>
          <span>KES 3,500</span>
        </div>
      </div>

      <div>
        <p className="font-display mb-2.5 text-[14px] font-semibold text-black">Colour</p>
        <div className="flex flex-wrap gap-2">
          {COLOUR_FILTERS.map((col) => (
            <Chip
              key={col.id}
              selected={filters.colour === col.id}
              onClick={() => {
                void setFilters({ colour: col.id });
                setVisibleCount(PAGE_SIZE);
              }}
            >
              {col.label}
            </Chip>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3 border-t border-[#ebebeb] pt-4">
        <Checkbox
          id="filter-in-stock"
          checked={filters.inStock}
          onCheckedChange={(checked) => void setFilters({ inStock: Boolean(checked) })}
        />
        <label htmlFor="filter-in-stock" className="cursor-pointer text-[14px] text-black">
          In stock only
        </label>
      </div>

      {activeFilterCount > 0 && (
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={handleResetFilters}
          className="w-full"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          <span>{copy.shop.resetFilters}</span>
        </Button>
      )}
    </div>
  );

  return (
    <div className="w-full max-w-full bg-white pb-16">
      <div className="rottique-container pt-10 lg:pt-14">
        {/* Centered Collection Title */}
        <header className="mb-8 text-center lg:mb-12">
          <h1 className="font-display text-[32px] leading-[1.15] font-semibold tracking-[-0.034em] text-black lg:text-[40px]">
            {heading}
          </h1>
          {subheading && (
            <p className="mx-auto mt-2.5 max-w-xl text-[15px] text-[#555555]">{subheading}</p>
          )}
        </header>

        {/* Toolbar: Pink Pill Filter Button Left, Sort Dropdown Right */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#ebebeb] pb-5">
          <div className="flex items-center gap-3">
            <Drawer.Root
              open={filterDrawerOpen}
              onOpenChange={setFilterDrawerOpen}
              direction="left"
            >
              <Drawer.Trigger asChild>
                <button
                  type="button"
                  className="font-display inline-flex h-[42px] cursor-pointer items-center gap-2 rounded-[30px] bg-[#f982b3] px-6 text-[14px] font-medium text-white transition-colors hover:bg-[#f568a3]"
                >
                  <SlidersHorizontal className="size-4" aria-hidden="true" />
                  <span>Filter{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}</span>
                </button>
              </Drawer.Trigger>
              <Drawer.Portal>
                <Drawer.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px]" />
                <Drawer.Content
                  aria-describedby={undefined}
                  className="fixed top-0 bottom-0 left-0 z-50 flex h-dvh w-full max-w-sm flex-col border-r border-[#ebebeb] bg-white outline-none"
                >
                  <div className="flex items-center justify-between border-b border-[#ebebeb] px-6 py-4">
                    <Drawer.Title className="font-display text-[18px] font-semibold text-black">
                      Filter ({filteredProducts.length})
                    </Drawer.Title>
                    <Drawer.Close asChild>
                      <button
                        type="button"
                        aria-label="Close filters"
                        className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-[#ebebeb] text-black hover:bg-[#f5f5f5]"
                      >
                        <X className="size-4" />
                      </button>
                    </Drawer.Close>
                  </div>
                  <div className="flex-1 overflow-y-auto px-6 py-5">{filterControls}</div>
                  <div className="border-t border-[#ebebeb] px-6 py-4">
                    <Button
                      type="button"
                      variant="primary"
                      size="md"
                      onClick={() => setFilterDrawerOpen(false)}
                      className="w-full"
                    >
                      Show {filteredProducts.length} Results
                    </Button>
                  </div>
                </Drawer.Content>
              </Drawer.Portal>
            </Drawer.Root>

            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="cursor-pointer text-[13px] text-[#555555] underline underline-offset-4 hover:text-black"
              >
                Clear all
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <label htmlFor="shop-sort-select" className="text-[14px] text-[#555555]">
              Sort by:
            </label>
            <select
              id="shop-sort-select"
              value={filters.sort}
              onChange={(e) => void setFilters({ sort: e.target.value })}
              className="h-[42px] cursor-pointer rounded-[30px] border border-[#ebebeb] bg-white px-4 pr-8 text-[14px] font-medium text-black focus:border-[#f982b3] focus:outline-none"
            >
              <option value="featured">Best selling</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price, low to high</option>
              <option value="price-desc">Price, high to low</option>
              <option value="rating">Top rated</option>
            </select>
          </div>
        </div>

        {/* Full-Width 4-Column Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-[10px] border border-[#ebebeb] bg-[#fff8f8] px-6 py-20 text-center">
            <h2 className="font-display text-[22px] font-semibold text-black">
              {copy.shop.emptyFilterTitle}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-[14px] text-[#555555]">
              {copy.shop.emptyFilterSubtitle}
            </p>
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={handleResetFilters}
              className="mt-6"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              <span>{copy.shop.resetFilters}</span>
            </Button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-x-[15px] gap-y-10 lg:grid-cols-4 lg:gap-x-[30px] lg:gap-y-12">
              {displayedProducts.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>

            {/* Pagination Footer */}
            <div className="mt-14 flex flex-col items-center gap-3 text-center">
              <p className="text-[13px] text-[#777777]">
                Showing {displayedProducts.length} of {filteredProducts.length} products
              </p>
              {hasMore && (
                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="min-w-[200px]"
                >
                  View More
                </Button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
