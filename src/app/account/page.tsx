"use client";

import React from "react";
import Link from "next/link";
import { Crosshair } from "@/components/Crosshair";
import { useLanguage } from "@/context/LanguageContext";

export default function AccountPage() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 sm:py-16">
      <div className="border-b border-[#DCDCDC] pb-6 flex items-end justify-between">
        <div>
          <p className="font-mono-tech text-[11px] font-bold text-[#FF1A1A]">
            {isAr ? "العضو // بوابة الوصول" : "MEMBER // ACCESS PORTAL"}
          </p>
          <h1 className="font-display-block text-5xl sm:text-6xl text-[#121212] mt-1">
            {isAr ? "حساب MooMoo" : "MOOMOO ACCOUNT"}
          </h1>
        </div>
        <Crosshair color="red" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mt-8">
        <div className="md:col-span-5 border border-[#DCDCDC] bg-white p-6 sm:p-8 space-y-4">
          <p className="font-mono-tech text-[10px] font-bold text-[#FF1A1A]">
            {isAr ? "الملف الشخصي // مستوى 01" : "PROFILE // TIER 01"}
          </p>
          <h2 className="font-condensed-ui font-extrabold text-3xl text-[#121212]">
            {isAr ? "عضو زائر" : "GUEST MEMBER"}
          </h2>
          <p className="font-mono-tech text-xs text-[#666666] leading-relaxed">
            {isAr
              ? "الوصول المبكر لإصدار DROP 001 مفعّل. أتمم الطلب لمتابعة الشحنات والطلبات."
              : "DROP 001 EARLY ACCESS ENABLED. CHECKOUT TO TRACK SHIPMENTS AND ARCHIVE ALLOCATIONS."}
          </p>
          <div className="pt-4 border-t border-[#EAEAEA] font-mono-tech text-xs space-y-1">
            <p>
              {isAr ? "المقاس المفضل: بوكسي L" : "DEFAULT FIT PREFERENCE: BOXY L"}
            </p>
            <p>
              {isAr
                ? "المنطقة: مصر — شحن سريع"
                : "REGION: EGYPT — EXPRESS DISPATCH"}
            </p>
          </div>
        </div>

        <div className="md:col-span-7 border border-[#DCDCDC] bg-white p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="font-mono-tech text-[10px] font-bold text-[#121212]">
              {isAr ? "الطلبات الأخيرة" : "RECENT ALLOCATIONS"}
            </p>
            <div className="mt-4 border border-dashed border-[#D4D4D4] p-8 text-center">
              <p className="font-mono-tech text-xs text-[#777777]">
                {isAr
                  ? "لا توجد شحنات نشطة في هذه الجلسة."
                  : "NO ACTIVE DISPATCHES IN THIS SESSION."}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/new-drop"
              className="bg-[#121212] hover:bg-[#FF1A1A] text-[#F4F4F4] font-mono-tech text-xs font-bold px-5 py-3 transition-colors"
            >
              {isAr ? "عرض إصدار 001 ←" : "VIEW DROP 001 →"}
            </Link>
            <Link
              href="/cart"
              className="border border-[#121212] text-[#121212] hover:bg-[#121212] hover:text-[#F4F4F4] font-mono-tech text-xs font-bold px-5 py-3 transition-colors"
            >
              {isAr ? "فتح سلة التسوق" : "OPEN SHOPPING BAG"}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
