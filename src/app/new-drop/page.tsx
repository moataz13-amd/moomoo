"use client";

import React from "react";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { Crosshair } from "@/components/Crosshair";
import { useLanguage } from "@/context/LanguageContext";

export default function NewDropPage() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const dropItems = PRODUCTS.filter((p) => p.isNew);

  return (
    <div>
      {/* Dark Drop Header */}
      <section className="bg-[#121212] text-[#F4F4F4] border-b border-[#262626]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 sm:py-20 relative">
          <Crosshair color="red" className="absolute top-6 end-8" />

          <p className="font-mono-tech text-[11px] font-bold tracking-[0.12em] text-[#FF1A1A]">
            {isAr ? "إصدار SS27 // DROP 001" : "SS27 RELEASE // DROP 001"}
          </p>
          <h1 className="font-display-block text-6xl sm:text-7xl lg:text-8xl mt-3 leading-[0.9]">
            {isAr ? (
              <>
                نظام الملابس
                <br />
                الثقيلة.
              </>
            ) : (
              <>
                THE HEAVYWEIGHT
                <br />
                SYSTEM.
              </>
            )}
          </h1>
          <p className="font-mono-tech text-xs text-[#BDBDBD] max-w-xl mt-6 leading-relaxed">
            {isAr
              ? "إصدار 001 يؤسس لخط MooMoo الرجالي: قطن فليس 480 GSM، جيرسيه 310 GSM، وبناطيل كارجو ريبستوب."
              : "DROP 001 ESTABLISHES THE CORE MOOMOO MENSWEAR SILHOUETTE: CUSTOM 480 GSM BRUSHED FLEECE, 310 GSM DRY JERSEY, AND ARTICULATED RIPSTOP UTILITY CARGOS."}
          </p>

          {/* Technical Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10 pt-8 border-t border-[#262626] font-mono-tech">
            <div>
              <p className="text-[10px] text-[#777777]">
                {isAr ? "وزن الفليس" : "FLEECE WEIGHT"}
              </p>
              <p className="text-lg font-bold text-[#F4F4F4] mt-1">480 GSM</p>
            </div>
            <div>
              <p className="text-[10px] text-[#777777]">
                {isAr ? "وزن الجيرسيه" : "JERSEY WEIGHT"}
              </p>
              <p className="text-lg font-bold text-[#F4F4F4] mt-1">310 GSM</p>
            </div>
            <div>
              <p className="text-[10px] text-[#777777]">
                {isAr ? "النسخة" : "EDITION"}
              </p>
              <p className="text-lg font-bold text-[#FF1A1A] mt-1">
                {isAr ? "إصدار محدود" : "LIMITED RUN"}
              </p>
            </div>
            <div>
              <p className="text-[10px] text-[#777777]">
                {isAr ? "التوافر" : "AVAILABILITY"}
              </p>
              <p className="text-lg font-bold text-[#F4F4F4] mt-1">
                {isAr ? "متوفر الآن" : "IN STOCK NOW"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Drop Pieces Grid */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 sm:py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="font-mono-tech text-[11px] font-bold text-[#FF1A1A]">
              {isAr ? "01 // تشكيلة DROP 001" : "01 // DROP 001 LINEUP"}
            </p>
            <h2 className="font-display-block text-4xl sm:text-5xl text-[#121212] mt-1">
              {isAr ? "أحدث الإصدارات" : "ALL NEW RELEASES"}
            </h2>
          </div>
          <Link
            href="/shop"
            className="font-mono-tech text-xs font-bold text-[#121212] hover:text-[#FF1A1A]"
          >
            {isAr ? "الكتالوج الكامل ←" : "FULL CATALOG →"}
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {dropItems.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
