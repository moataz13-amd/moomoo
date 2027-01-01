"use client";

import React from "react";
import Link from "next/link";
import { MooMooLogo } from "@/components/MooMooLogo";
import { Crosshair } from "@/components/Crosshair";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutPage() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";

  const pillars = isAr
    ? [
        {
          num: "01",
          title: "خامات ثقيلة 480 GSM",
          body: "كل هودي في MooMoo مقصوص من قطن فليس عضوي مخصص ليحافظ على القصّة البوكسي المتماسكة طوال المواسم.",
        },
        {
          num: "02",
          title: "تفاصيل عملية متقنة",
          body: "بناطيل كارجو بمفاصل ركبة، سوست مقاومة للطقس، وإكسسوارات معدنية مطفية مصممة للحركة اليومية.",
        },
        {
          num: "03",
          title: "إصدارات محدودة",
          body: "ننتج كبسولات مرقمة بكميات مدروسة بدلاً من الإنتاج العشوائي. عند نفاد أي إصدار يدخل أرشيف MooMoo.",
        },
        {
          num: "04",
          title: "خليك حاد. اختلف عن الكل.",
          body: "توازن بين دقة التفصيل وأسلوب الشارع الحديث ليمنحك حضورًا قويًا في كل مكان.",
        },
      ]
    : [
        {
          num: "01",
          title: "480 GSM CUSTOM MILLING",
          body: "Every MooMoo hoodie is cut from custom-knitted loopback and brushed organic cotton fleece engineered to hold architectural box structure across seasons.",
        },
        {
          num: "02",
          title: "FUNCTIONAL UTILITY",
          body: "Articulated cargo knees, concealed storm zippers, and matte oxidized metal hardware built for real urban movement.",
        },
        {
          num: "03",
          title: "LIMITED DROP CADENCE",
          body: "We produce numbered capsules rather than endless seasonal landfill. Once a Drop 001 garment sells through, it enters the MooMoo Archive.",
        },
        {
          num: "04",
          title: "STAY SHARP. STAND APART.",
          body: "Tailored shoulder geometry meets street proportion — designed to pair effortlessly from monochrome studio fits to concrete nights.",
        },
      ];

  return (
    <div>
      {/* Manifesto Hero */}
      <section
        id="manifesto"
        className="bg-[#121212] text-[#F4F4F4] border-b border-[#262626]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-16 sm:py-24 relative">
          <Crosshair color="red" className="absolute top-6 end-8" />
          <p className="font-mono-tech text-[11px] font-bold tracking-[0.12em] text-[#FF1A1A]">
            {isAr
              ? "بيان البراند // تأسس 2027"
              : "BRAND MANIFESTO // EST. 2027"}
          </p>
          <h1 className="font-display-block text-6xl sm:text-7xl lg:text-8xl mt-3 leading-[0.9] max-w-4xl">
            {isAr ? (
              <>
                صُمّم للرجل الذي{" "}
                <span className="text-[#FF1A1A]">يتحرك بثقة وهدف.</span>
              </>
            ) : (
              <>
                BUILT FOR MEN WHO{" "}
                <span className="text-[#FF1A1A]">MOVE WITH PURPOSE.</span>
              </>
            )}
          </h1>
          <p className="font-mono-tech text-xs sm:text-sm text-[#BDBDBD] max-w-2xl mt-7 leading-relaxed">
            {isAr
              ? "تأسست MOOMOO® على قاعدة واضحة: إزالة التعقيد، التركيز على كثافة وجودة الخامة، وتصميم ملابس رجالية تفرض حضورها بهدوء."
              : "MOOMOO® WAS FOUNDED ON A SINGLE DESIGN RULE: STRIP AWAY NOISE, DOUBLE DOWN ON FABRIC DENSITY, AND ENGINEER MENSWEAR THAT COMMANDS SPACE WITHOUT ASKING PERMISSION."}
          </p>
        </div>
      </section>

      {/* Design System & Material Pillars */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: System Swatches & Typography */}
          <div
            id="system"
            className="lg:col-span-5 border border-[#DCDCDC] bg-white p-8 space-y-8"
          >
            <div className="flex items-center justify-between">
              <MooMooLogo />
              <span className="font-mono-tech text-[10px] text-[#777777]">
                {isAr ? "نظام التصميم والملابس" : "UI + GARMENT SYSTEM"}
              </span>
            </div>

            <div className="space-y-3">
              <p className="font-mono-tech text-[10px] text-[#FF1A1A] tracking-[0.1em]">
                {isAr ? "لوحة الألوان" : "COLOR ARCHITECTURE"}
              </p>
              <div className="grid grid-cols-3 gap-3 font-mono-tech text-[10px]">
                <div className="border border-[#DCDCDC]">
                  <div className="h-16 bg-[#121212]" />
                  <div className="p-2">
                    <p className="font-bold">{isAr ? "فحمي" : "CHARCOAL"}</p>
                    <p className="text-[#777777]">#121212</p>
                  </div>
                </div>
                <div className="border border-[#DCDCDC]">
                  <div className="h-16 bg-[#F4F4F4]" />
                  <div className="p-2">
                    <p className="font-bold">{isAr ? "أوف وايت" : "CONCRETE"}</p>
                    <p className="text-[#777777]">#F4F4F4</p>
                  </div>
                </div>
                <div className="border border-[#DCDCDC]">
                  <div className="h-16 bg-[#FF1A1A]" />
                  <div className="p-2">
                    <p className="font-bold">{isAr ? "أحمر" : "ELECTRIC"}</p>
                    <p className="text-[#777777]">#FF1A1A</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#EAEAEA]">
              <p className="font-mono-tech text-[10px] text-[#FF1A1A] tracking-[0.1em]">
                {isAr ? "نظام الخطوط" : "TYPOGRAPHIC SPECIMEN"}
              </p>
              <div className="flex items-end gap-5 mt-3">
                <span className="font-display-block text-7xl text-[#121212] leading-none">
                  {isAr ? "أب" : "Aa"}
                </span>
                <div className="font-mono-tech text-[10px] text-[#666666] space-y-0.5">
                  <p className="text-[#121212] font-bold">
                    {isAr
                      ? "عريض / متماسك / جريء"
                      : "CONDENSED / BOLD / UNBROKEN"}
                  </p>
                  <p>MOOMOO® TYPE SYSTEM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: 4 Craft Pillars */}
          <div
            id="materials"
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {pillars.map((item) => (
              <div
                key={item.num}
                className="border border-[#DCDCDC] bg-white p-7 flex flex-col justify-between"
              >
                <div>
                  <p className="font-mono-tech text-xs font-bold text-[#FF1A1A]">
                    {item.num} {"//"} {isAr ? "مبدأ" : "PRINCIPLE"}
                  </p>
                  <h2 className="font-condensed-ui font-extrabold text-2xl text-[#121212] mt-2">
                    {item.title}
                  </h2>
                  <p className="text-sm text-[#555555] leading-relaxed mt-3">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-3 bg-[#121212] hover:bg-[#FF1A1A] text-[#F4F4F4] font-mono-tech text-xs font-bold tracking-[0.08em] px-8 py-4 transition-colors"
          >
            {isAr ? "استكشف إصدار 001 ←" : "EXPLORE DROP 001 →"}
          </Link>
        </div>
      </section>
    </div>
  );
}
