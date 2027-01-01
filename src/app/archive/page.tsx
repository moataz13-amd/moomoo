"use client";

import React from "react";
import Link from "next/link";
import { ARCHIVE_DROPS } from "@/data/lookbook";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { Crosshair } from "@/components/Crosshair";
import { useLanguage } from "@/context/LanguageContext";

export default function ArchivePage() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const archivalPieces = PRODUCTS.filter((p) => p.isArchive || !p.isNew);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 sm:py-16">
      {/* Header */}
      <div className="border-b border-[#DCDCDC] pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="font-mono-tech text-[11px] font-bold tracking-[0.1em] text-[#FF1A1A]">
            {isAr
              ? "الأرشيف // الإصدارات السابقة"
              : "VAULT // HISTORICAL RELEASES"}
          </p>
          <h1 className="font-display-block text-5xl sm:text-7xl text-[#121212] mt-2">
            {isAr ? "أرشيف MooMoo" : "MOOMOO ARCHIVE"}
          </h1>
          <p className="font-mono-tech text-xs text-[#666666] mt-3 max-w-xl">
            {isAr
              ? "توثيق المجموعات الرجالية السابقة وتجارب الخامات والنماذج المحدودة من استوديو MooMoo."
              : "DOCUMENTING PREVIOUS MENSWEAR CAPSULES, FABRIC TRIALS, AND SOLD-OUT PROTOTYPES FROM THE MOOMOO STUDIO."}
          </p>
        </div>
        <Crosshair color="red" />
      </div>

      {/* Capsule Timeline Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        {ARCHIVE_DROPS.map((drop) => (
          <article
            key={drop.code}
            id={drop.code.toLowerCase().replace(/\s+/g, "-")}
            className="border border-[#DCDCDC] bg-white flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-[4/3] bg-[#1A1A1A] overflow-hidden">
                <span
                  className={`absolute top-3 start-3 z-10 font-mono-tech text-[9px] font-bold px-2 py-0.5 ${
                    drop.status === "SOLD OUT"
                      ? "bg-[#121212] text-[#F4F4F4]"
                      : "bg-[#FF1A1A] text-white"
                  }`}
                >
                  {isAr ? drop.statusAr : drop.status}
                </span>
                <img
                  src={drop.image}
                  alt={isAr ? drop.titleAr : drop.title}
                  className="w-full h-full object-cover grayscale contrast-110 hover:grayscale-0 transition-all duration-500"
                />
              </div>

              <div className="p-6">
                <p className="font-mono-tech text-[10px] text-[#FF1A1A] font-bold">
                  {drop.code} — {drop.season} ({drop.piecesCount}{" "}
                  {isAr ? "قطعة" : "PIECES"})
                </p>
                <h2 className="font-display-block text-3xl text-[#121212] mt-2">
                  {isAr ? drop.titleAr : drop.title}
                </h2>
                <p className="text-xs text-[#555555] leading-relaxed mt-3">
                  {isAr ? drop.notesAr : drop.notes}
                </p>
              </div>
            </div>

            <div className="px-6 pb-6">
              <Link
                href={`/product/${drop.slug}`}
                className="inline-block font-mono-tech text-[11px] font-bold text-[#121212] hover:text-[#FF1A1A] underline underline-offset-4"
              >
                {isAr ? "معاينة قطعة الأرشيف ←" : "INSPECT ARCHIVE PIECE →"}
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Vault Items */}
      <div id="vault-pieces" className="mt-16 pt-10 border-t border-[#DCDCDC]">
        <p className="font-mono-tech text-[11px] font-bold text-[#FF1A1A]">
          {isAr ? "القطع المتاحة في الأرشيف" : "REMAINING STUDIO ARCHIVE"}
        </p>
        <h2 className="font-display-block text-3xl sm:text-4xl text-[#121212] mt-1 mb-7">
          {isAr ? "مختارات الأرشيف" : "SELECT VAULT PIECES"}
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {archivalPieces.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
