"use client";

import React from "react";
import Link from "next/link";
import { LOOKBOOK_ENTRIES } from "@/data/lookbook";
import { Crosshair } from "@/components/Crosshair";
import { useLanguage } from "@/context/LanguageContext";

export default function LookbookPage() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";

  return (
    <div>
      {/* Header */}
      <section className="bg-[#121212] text-[#F4F4F4] border-b border-[#262626]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 sm:py-18 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-mono-tech text-[11px] font-bold tracking-[0.12em] text-[#FF1A1A]">
              {isAr ? "02 / التوجه البصري" : "02 / EDITORIAL DIRECTION"}
            </p>
            <h1 className="font-display-block text-5xl sm:text-7xl lg:text-8xl mt-2">
              {isAr ? "لوك بوك SS27" : "SS27 LOOKBOOK"}
            </h1>
            <p className="font-mono-tech text-xs text-[#BDBDBD] mt-4 max-w-lg">
              {isAr
                ? "خام. مفصّل. رجال حقيقيون. جلسة تصوير ميدانية لاختبار الخامة والحركة."
                : "RAW. TAILORED. REAL MEN. SHOT ON CONCRETE LOCATIONS TO TEST STRUCTURE, DRAPE, AND MOVEMENT."}
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-[#F4F4F4] hover:bg-[#FF1A1A] text-[#121212] hover:text-[#F4F4F4] font-mono-tech text-xs font-bold px-5 py-3 transition-colors shrink-0"
          >
            {isAr ? "تسوق كل القطع ←" : "SHOP ALL PIECES →"}
          </Link>
        </div>
      </section>

      {/* Editorial Plates */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-12">
        {LOOKBOOK_ENTRIES.map((look, index) => {
          const garments = isAr ? look.garmentsAr : look.garments;
          return (
            <article
              key={look.id}
              id={look.id}
              className="grid grid-cols-1 lg:grid-cols-12 border border-[#DCDCDC] bg-white relative"
            >
              <Crosshair
                color="red"
                className="absolute -top-1.5 -end-1.5 z-10"
              />

              <div
                className={`lg:col-span-7 bg-[#1A1A1A] overflow-hidden ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <img
                  src={look.image}
                  alt={isAr ? look.titleAr : look.title}
                  className="w-full aspect-[4/4.5] lg:aspect-[16/12] object-cover object-center"
                />
              </div>

              <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between">
                <div>
                  <p className="font-mono-tech text-[11px] font-bold text-[#FF1A1A] tracking-[0.1em]">
                    {isAr ? look.lookNumberAr : look.lookNumber} {"//"}{" "}
                    {isAr ? look.locationAr : look.location}
                  </p>
                  <h2 className="font-display-block text-4xl sm:text-5xl text-[#121212] mt-3">
                    {isAr ? look.titleAr : look.title}
                  </h2>
                  <p className="font-mono-tech text-xs text-[#666666] mt-2">
                    {isAr ? look.subtitleAr : look.subtitle}
                  </p>

                  <div className="mt-8 pt-6 border-t border-[#EAEAEA]">
                    <p className="font-mono-tech text-[10px] text-[#888888] tracking-[0.08em] mb-3">
                      {isAr ? "القطع الظاهرة" : "FEATURED GARMENTS"}
                    </p>
                    <ul className="space-y-2 font-condensed-ui font-bold text-lg text-[#121212]">
                      {garments.map((g) => (
                        <li key={g} className="flex items-center gap-2.5">
                          <span className="w-2 h-2 bg-[#FF1A1A]" />
                          <span>{g}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#EAEAEA] flex items-center justify-between">
                  <Link
                    href={`/product/${look.featuredSlug}`}
                    className="bg-[#121212] hover:bg-[#FF1A1A] text-[#F4F4F4] font-mono-tech text-xs font-bold tracking-[0.06em] px-5 py-3 transition-colors"
                  >
                    {isAr ? "تسوق هذه الإطلالة ←" : "SHOP THIS LOOK →"}
                  </Link>
                  <span className="font-mono-tech text-[10px] text-[#888888]">
                    0{index + 1} / 0{LOOKBOOK_ENTRIES.length}
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
