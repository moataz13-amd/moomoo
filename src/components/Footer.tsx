"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MooMooLogo } from "./MooMooLogo";
import { Crosshair } from "./Crosshair";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#121212] text-[#F4F4F4] border-t border-[#262626] mt-auto overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-12 sm:pt-16 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#262626]">
          {/* Brand Column (no color swatches) */}
          <div className="md:col-span-5 space-y-5">
            <MooMooLogo inverted />
            <p className="font-mono-tech text-[11px] text-[#999999] leading-relaxed max-w-sm">
              {isAr
                ? "براند MooMoo للملابس الرجالية — ستريت وير بخامات ثقيلة 480 GSM، جواكت تقنية وقصات عصرية واضحة."
                : "MOOMOO MENSWEAR SYSTEM — ENGINEERED HEAVYWEIGHT STREETWEAR. 480 GSM MILLED FLEECE, TECHNICAL OUTERWEAR & ARCHITECTURAL CUTS."}
            </p>
          </div>

          {/* Navigation Columns */}
          <div className="md:col-span-3 grid grid-cols-2 gap-6">
            <div>
              <p className="font-mono-tech text-[10px] text-[#FF1A1A] tracking-[0.12em] mb-3">
                {isAr ? "الكتالوج" : "CATALOG"}
              </p>
              <ul className="space-y-2 font-mono-tech text-[11px] text-[#CCCCCC]">
                <li>
                  <Link
                    href="/new-drop"
                    className="hover:text-[#FF1A1A] transition-colors"
                  >
                    {isAr ? "إصدار 001 الجديد" : "NEW DROP 001"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop"
                    className="hover:text-[#FF1A1A] transition-colors"
                  >
                    {isAr ? "كل الملابس الرجالية" : "ALL MENSWEAR"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/lookbook"
                    className="hover:text-[#FF1A1A] transition-colors"
                  >
                    {isAr ? "لوك بوك SS27" : "LOOKBOOK SS27"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/archive"
                    className="hover:text-[#FF1A1A] transition-colors"
                  >
                    {isAr ? "الأرشيف" : "ARCHIVE"}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono-tech text-[10px] text-[#FF1A1A] tracking-[0.12em] mb-3">
                {isAr ? "النظام" : "SYSTEM"}
              </p>
              <ul className="space-y-2 font-mono-tech text-[11px] text-[#CCCCCC]">
                <li>
                  <Link
                    href="/about"
                    className="hover:text-[#FF1A1A] transition-colors"
                  >
                    {isAr ? "عن MooMoo" : "ABOUT MOOMOO"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/cart"
                    className="hover:text-[#FF1A1A] transition-colors"
                  >
                    {isAr ? "سلة التسوق" : "SHOPPING BAG"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/checkout"
                    className="hover:text-[#FF1A1A] transition-colors"
                  >
                    {isAr ? "إتمام الطلب" : "CHECKOUT"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/account"
                    className="hover:text-[#FF1A1A] transition-colors"
                  >
                    {isAr ? "حساب العضو" : "MEMBER ACCESS"}
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Drop Notification Form */}
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center justify-between">
              <p className="font-mono-tech text-[10px] text-[#FF1A1A] tracking-[0.12em]">
                {isAr ? "04 // قائمة الإصدارات الخاصة" : "04 // PRIVATE DROP LIST"}
              </p>
              <Crosshair color="red" />
            </div>
            <p className="font-condensed-ui text-xl font-bold tracking-tight">
              {isAr
                ? "احصل على وصول مبكر لإصدار 002"
                : "GET EARLY ACCESS TO DROP 002"}
            </p>
            {subscribed ? (
              <div className="border border-[#FF1A1A] bg-[#1A1A1A] px-4 py-3 font-mono-tech text-xs text-[#F4F4F4]">
                {isAr
                  ? "تم التأكيد — تم تسجيلك في قائمة MooMoo."
                  : "CONFIRMED — YOU ARE ON THE MOOMOO DROP LIST."}
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={
                    isAr ? "أدخل بريدك الإلكتروني" : "ENTER EMAIL ADDRESS"
                  }
                  className="flex-1 bg-[#1B1B1B] border border-[#333333] px-3.5 py-2.5 font-mono-tech text-[11px] text-[#F4F4F4] placeholder:text-[#666666] focus:outline-none focus:border-[#FF1A1A]"
                />
                <button
                  type="submit"
                  className="bg-[#F4F4F4] hover:bg-[#FF1A1A] text-[#121212] hover:text-[#F4F4F4] font-mono-tech text-[11px] font-bold px-4 py-2.5 transition-colors cursor-pointer shrink-0"
                >
                  {isAr ? "انضم ←" : "JOIN →"}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Copyright Bar (Above the Full-Width Giant Logo) */}
        <div className="py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono-tech text-[10px] text-[#777777] border-b border-[#262626]">
          <p>
            {isAr
              ? "© 2027 MOOMOO® للملابس الرجالية. جميع الحقوق محفوظة."
              : "© 2027 MOOMOO® MENSWEAR SYSTEM. ALL RIGHTS RESERVED."}
          </p>
          <p>
            {isAr
              ? "تأسس 2027 — خليك حاد. اختلف عن الكل."
              : "EST. 2027 — STAY SHARP. STAND APART."}
          </p>
        </div>

        {/* Full-Width Oversized Brand Logo at the Very Bottom */}
        <div dir="ltr" className="pt-8 sm:pt-10 pb-2 select-none">
          <Link
            href="/"
            aria-label="MOOMOO Home"
            className="w-full flex items-center justify-between gap-2.5 sm:gap-6 group"
          >
            <svg
              viewBox="0 0 26 22"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="w-[15vw] max-w-[220px] h-auto shrink-0"
            >
              <path
                d="M0 22V2L6.5 0L11 10.5L7 14L5 9.5V22H0Z"
                fill="#F4F4F4"
              />
              <path d="M10.5 22L16.5 0H20.5L14.5 22H10.5Z" fill="#FF1A1A" />
              <path
                d="M19.5 22V10.5L26 2V22H21V13.5L19.5 16.5V22Z"
                fill="#F4F4F4"
              />
            </svg>

            <span
              style={{
                fontFamily: 'var(--font-anton), "Impact", sans-serif',
              }}
              className="text-[19vw] xl:text-[268px] leading-[0.82] tracking-[-0.03em] text-[#F4F4F4] uppercase whitespace-nowrap"
            >
              MOOMOO
              <sup className="text-[4.5vw] xl:text-[62px] text-[#FF1A1A] font-sans font-black align-super ms-1">
                ®
              </sup>
            </span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
