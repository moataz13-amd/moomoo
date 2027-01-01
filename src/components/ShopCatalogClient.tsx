"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  PRODUCTS,
  CATEGORY_LABELS,
  type ProductCategory,
} from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { Crosshair } from "@/components/Crosshair";
import { useLanguage } from "@/context/LanguageContext";

type SortKey = "featured" | "price-asc" | "price-desc";

const CATEGORIES: Array<ProductCategory | "all"> = [
  "all",
  "hoodies",
  "tees",
  "outerwear",
  "cargos",
  "accessories",
];

function ShopCatalogInner({
  initialQuery,
  initialCat,
}: {
  initialQuery: string;
  initialCat: ProductCategory | "all";
}) {
  const { lang } = useLanguage();
  const isAr = lang === "ar";

  const [category, setCategory] = useState<ProductCategory | "all">(
    CATEGORIES.includes(initialCat) ? initialCat : "all"
  );
  const [sort, setSort] = useState<SortKey>("featured");
  const [query, setQuery] = useState(initialQuery);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.nameAr.toLowerCase().includes(q) ||
        p.colorway.toLowerCase().includes(q) ||
        p.colorwayAr.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    });

    if (sort === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sort === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [category, sort, query]);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-10 sm:py-14">
      {/* Page Header */}
      <div className="border-b border-[#DCDCDC] pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="font-mono-tech text-[11px] font-bold tracking-[0.1em] text-[#FF1A1A]">
            {isAr ? "الكتالوج // ملابس رجالية" : "CATALOG // MENSWEAR"}
          </p>
          <h1 className="font-display-block text-5xl sm:text-6xl lg:text-7xl text-[#121212] mt-2">
            {isAr ? "تسوق MooMoo" : "SHOP MOOMOO"}
          </h1>
          <p className="font-mono-tech text-xs text-[#666666] mt-3">
            {isAr
              ? "ملابس ستريت وير رجالية ثقيلة — إصدار 001 والقطع الأساسية (الأسعار بالجنيه المصري)"
              : "HEAVYWEIGHT STREETWEAR UNIFORM — DROP 001 & CORE ESSENTIALS (PRICES IN EGP)"}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <Crosshair color="red" />
          <span className="font-mono-tech text-xs text-[#121212] font-bold">
            {filteredProducts.length} {isAr ? "قطعة" : "PIECES"}
          </span>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="py-6 border-b border-[#DCDCDC] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`font-mono-tech text-[11px] font-bold tracking-[0.06em] px-3.5 py-2 border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#121212] text-[#F4F4F4] border-[#121212]"
                    : "bg-white text-[#121212] border-[#D4D4D4] hover:border-[#121212]"
                }`}
              >
                {isAr ? CATEGORY_LABELS[cat].ar : CATEGORY_LABELS[cat].en}
              </button>
            );
          })}
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isAr ? "ابحث بالاسم..." : "FILTER BY KEYWORD..."}
            className="bg-white border border-[#D4D4D4] px-3.5 py-2 font-mono-tech text-[11px] text-[#121212] placeholder:text-[#888888] focus:outline-none focus:border-[#121212]"
          />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            aria-label={isAr ? "ترتيب المنتجات" : "Sort products"}
            className="bg-white border border-[#D4D4D4] px-3.5 py-2 font-mono-tech text-[11px] text-[#121212] focus:outline-none focus:border-[#121212] cursor-pointer"
          >
            <option value="featured">
              {isAr ? "الترتيب: المميز" : "SORT: FEATURED"}
            </option>
            <option value="price-asc">
              {isAr ? "السعر: من الأقل للأعلى" : "PRICE: LOW → HIGH"}
            </option>
            <option value="price-desc">
              {isAr ? "السعر: من الأعلى للأقل" : "PRICE: HIGH → LOW"}
            </option>
          </select>
        </div>
      </div>

      {/* Product Grid — 2 Columns on Mobile */}
      {filteredProducts.length === 0 ? (
        <div className="py-20 text-center border border-dashed border-[#CCCCCC] mt-8 bg-white">
          <p className="font-mono-tech text-xs text-[#FF1A1A]">
            {isAr ? "0 نتائج" : "0 RESULTS"}
          </p>
          <p className="font-display-block text-3xl text-[#121212] mt-2">
            {isAr ? "لا توجد قطع مطابقة" : "NO MATCHING GARMENTS"}
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setQuery("");
            }}
            className="mt-5 bg-[#121212] text-[#F4F4F4] font-mono-tech text-xs px-5 py-2.5 hover:bg-[#FF1A1A] transition-colors cursor-pointer"
          >
            {isAr ? "إعادة ضبط الفلاتر" : "RESET FILTERS"}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6 mt-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export function ShopCatalogClient() {
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const urlCat =
    (searchParams.get("cat") as ProductCategory | "all") ?? "all";

  return (
    <ShopCatalogInner
      key={`${urlQuery}-${urlCat}`}
      initialQuery={urlQuery}
      initialCat={urlCat}
    />
  );
}
