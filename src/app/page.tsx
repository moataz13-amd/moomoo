"use client";

import React from "react";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { LOOKBOOK_ENTRIES } from "@/data/lookbook";
import { ProductCard } from "@/components/ProductCard";
import { FeaturedSpotlight } from "@/components/FeaturedSpotlight";
import { Crosshair } from "@/components/Crosshair";
import { useLanguage } from "@/context/LanguageContext";

export default function HomePage() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const featuredHoodie = PRODUCTS[0];
  const gridProducts = PRODUCTS.slice(1, 5);

  return (
    <div className="bg-[#F4F4F4] text-[#121212]">
      {/* =========================================================
          HERO SECTION — FULL-BLEED DARK BRUTALIST EDITORIAL
      ========================================================== */}
      <section className="relative bg-[#0B0B0B] text-[#F4F4F4] overflow-hidden border-b border-[#262626]">
        {/* Background Editorial Model Image */}
        <div className="absolute inset-0">
          <img
            src="/images/hero-model.jpg"
            alt={isAr ? "تشكيلة MooMoo الرجالية" : "MooMoo Menswear Editorial Drop 001"}
            className={`w-full h-full object-cover opacity-85 ${
              isAr ? "object-center md:object-[30%_center]" : "object-center md:object-[70%_center]"
            }`}
          />
          <div
            className={`absolute inset-0 ${
              isAr
                ? "bg-gradient-to-l from-[#0B0B0B] via-[#0B0B0B]/75 to-transparent"
                : "bg-gradient-to-r from-[#0B0B0B] via-[#0B0B0B]/75 to-transparent"
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/90 via-transparent to-[#0B0B0B]/30" />
        </div>

        {/* Technical Crosshairs */}
        <Crosshair color="red" className="absolute top-6 start-6 z-10" />
        <Crosshair color="red" className="absolute top-6 end-6 z-10" />
        <Crosshair color="red" className="hidden md:block absolute top-1/2 end-10 z-10" />
        <Crosshair color="red" className="hidden md:block absolute bottom-20 start-[38%] z-10" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 pt-14 sm:pt-20 pb-8 sm:pb-12 min-h-[540px] sm:min-h-[640px] lg:min-h-[700px] flex flex-col justify-between">
          {/* Giant Display Typography */}
          <div className="max-w-3xl">
            <h1 className="relative select-none">
              <span className="block font-display-block text-[64px] sm:text-[110px] lg:text-[148px] tracking-[-0.025em] text-[#F4F4F4] leading-[0.88]">
                {isAr ? "صُمّم" : "BUILT"}
              </span>

              <span className="relative z-20 inline-block font-brush text-2xl sm:text-4xl lg:text-[42px] text-[#F4F4F4] -rotate-6 ms-14 sm:ms-24 -my-2 sm:-my-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                {isAr ? "لـ" : "FOR"}
              </span>

              <span
                style={{
                  fontFamily: 'var(--font-anton), "Impact", sans-serif',
                }}
                className="relative block text-[72px] sm:text-[120px] lg:text-[156px] tracking-[-0.025em] text-[#F4F4F4] leading-[0.88] uppercase"
              >
                MOOMOO
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute start-2 sm:start-6 top-1/2 w-[58%] max-w-[360px] h-[5px] sm:h-[7px] bg-[#FF1A1A] -rotate-[32deg] -translate-y-1/2 shadow-[0_0_18px_rgba(255,26,26,0.55)]"
                />
              </span>
            </h1>

            <p className="font-mono-tech text-[11px] sm:text-xs tracking-[0.12em] text-[#DCDCDC] mt-6 sm:mt-8">
              {isAr
                ? "SS27 — إصدار 001 / ستريت وير رجالي بخامات ثقيلة"
                : "SS27 — DROP 001 / HEAVYWEIGHT MENSWEAR SYSTEM"}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-3 bg-[#F4F4F4] hover:bg-[#FF1A1A] text-[#121212] hover:text-[#F4F4F4] font-mono-tech text-xs font-bold tracking-[0.06em] px-6 py-3.5 transition-colors"
              >
                <span>{isAr ? "تسوق الإصدار" : "SHOP THE DROP"}</span>
                <span>{isAr ? "←" : "→"}</span>
              </Link>
              <Link
                href="/lookbook"
                className="inline-flex items-center gap-2 border border-[#F4F4F4]/40 hover:border-[#FF1A1A] text-[#F4F4F4] font-mono-tech text-xs tracking-[0.06em] px-5 py-3.5 transition-colors"
              >
                <span>{isAr ? "لوك بوك SS27" : "LOOKBOOK SS27"}</span>
              </Link>
            </div>
          </div>

          {/* Bottom Editorial Hero Metadata */}
          <div className="pt-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4 font-mono-tech text-[10px] tracking-[0.08em] text-[#C8C8C8]">
            <div className="space-y-0.5">
              <p className="text-[#F4F4F4] font-semibold">
                {isAr ? "صُنع ليدوم" : "CRAFTED TO LAST"}
              </p>
              <p>{isAr ? "مفصّل للحركة" : "TAILORED TO MOVE"}</p>
            </div>
            <div className="sm:text-end space-y-0.5">
              <p className="text-[#F4F4F4] font-semibold">
                {isAr
                  ? "إطلالة 01 — هودي MooMoo الأساسي"
                  : "LOOK 01 — MOOMOO CORE HOODIE"}
              </p>
              <p className="text-[#999999]">
                {isAr ? "أسود مغسول // 480 GSM" : "BLACK WASH // 480 GSM"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          01 / LATEST DROP — ASYMMETRIC GRID (2 COLS ON MOBILE)
      ========================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
          {/* Left Column: Section Heading + Tall Featured Hoodie Card (Desktop) */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-7">
            <div className="space-y-3">
              <p className="font-mono-tech text-[11px] font-bold tracking-[0.1em] text-[#FF1A1A]">
                {isAr ? "01 / أحدث إصدار" : "01 / LATEST DROP"}
              </p>
              <h2 className="font-display-block text-4xl sm:text-5xl text-[#121212]">
                {isAr ? (
                  <>
                    تشكيلة
                    <br />
                    الإصدار
                  </>
                ) : (
                  <>
                    CURATED
                    <br />
                    DROP GRID
                  </>
                )}
              </h2>
              <p className="font-mono-tech text-[11px] text-[#666666] tracking-[0.04em]">
                {isAr ? "ثقيل. نظيف. رجالي." : "HEAVY. CLEAN. MENSWEAR."}
              </p>
              <div className="pt-1">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-bold tracking-[0.06em] text-[#121212] hover:text-[#FF1A1A] transition-colors"
                >
                  <span>{isAr ? "عرض الكل" : "VIEW ALL"}</span>
                  <span>{isAr ? "←" : "→"}</span>
                </Link>
              </div>
            </div>

            <div className="hidden lg:block">
              <ProductCard product={featuredHoodie} tall />
            </div>
          </div>

          {/* Right 2 Columns: 2x2 Product Grid on Desktop / 2-Col Grid on Mobile */}
          <div className="lg:col-span-8 grid grid-cols-2 gap-3 sm:gap-6">
            <div className="lg:hidden">
              <ProductCard product={featuredHoodie} />
            </div>
            {gridProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
            <div className="lg:hidden">
              <ProductCard product={PRODUCTS[5]} />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          FULL-WIDTH DARK SLOGAN BANNER
      ========================================================== */}
      <section className="bg-[#121212] text-[#F4F4F4] border-y border-[#262626]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-8 sm:py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <h2 className="font-display-block text-4xl sm:text-5xl lg:text-[56px] tracking-[-0.02em] leading-none">
            {isAr ? (
              <>
                خليك حاد.{" "}
                <span className="text-[#FF1A1A]">اختلف عن الكل.</span>
              </>
            ) : (
              <>
                STAY SHARP.{" "}
                <span className="text-[#FF1A1A]">STAND APART.</span>
              </>
            )}
          </h2>

          <div className="flex items-center gap-6 shrink-0">
            <span
              aria-hidden="true"
              className="hidden sm:inline-block font-mono-tech text-sm tracking-[0.35em] text-[#FF1A1A] select-none"
            >
              ×××
            </span>
            <Link
              href="/lookbook"
              className="inline-flex items-center gap-3 bg-[#F4F4F4] hover:bg-[#FF1A1A] text-[#121212] hover:text-[#F4F4F4] font-mono-tech text-xs font-bold tracking-[0.06em] px-5 py-3 transition-colors"
            >
              <span>{isAr ? "استكشف اللوك بوك" : "EXPLORE LOOKBOOK"}</span>
              <span>{isAr ? "←" : "→"}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================
          02 / EDITORIAL DIRECTION — 4-PANEL PORTRAIT STRIP
      ========================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 sm:py-16 border-b border-[#DCDCDC]">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <p className="font-mono-tech text-[11px] font-bold tracking-[0.1em] text-[#FF1A1A]">
              {isAr ? "02 / التوجه البصري" : "02 / EDITORIAL DIRECTION"}
            </p>
            <h2 className="font-display-block text-3xl sm:text-4xl lg:text-5xl text-[#121212] mt-1.5">
              {isAr ? "خام. مفصّل. رجال حقيقيون." : "RAW. TAILORED. REAL MEN."}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/lookbook"
              className="hidden sm:inline-flex font-mono-tech text-[11px] font-bold text-[#121212] hover:text-[#FF1A1A] transition-colors"
            >
              {isAr ? "كل الإطلالات ←" : "ALL LOOKS →"}
            </Link>
            <Crosshair color="red" />
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {LOOKBOOK_ENTRIES.map((entry) => (
            <Link
              key={entry.id}
              href={`/lookbook#${entry.id}`}
              className="group relative aspect-[3/4] bg-[#1C1C1C] overflow-hidden border border-[#DCDCDC]"
            >
              <img
                src={entry.image}
                alt={isAr ? entry.titleAr : entry.title}
                className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-3 start-3 end-3 text-[#F4F4F4]">
                <p className="font-mono-tech text-[9px] text-[#FF1A1A] tracking-[0.1em] font-bold">
                  {isAr ? entry.lookNumberAr : entry.lookNumber}
                </p>
                <p className="font-condensed-ui text-base sm:text-lg font-bold tracking-tight leading-tight mt-0.5">
                  {isAr ? entry.titleAr : entry.title}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* =========================================================
          03 / FLAGSHIP PIECE SPOTLIGHT
      ========================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 sm:py-16">
        <FeaturedSpotlight product={featuredHoodie} />
      </section>
    </div>
  );
}
