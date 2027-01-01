"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Truck, RefreshCw, Mail } from "lucide-react";
import { Crosshair } from "@/components/Crosshair";
import { useLanguage } from "@/context/LanguageContext";
import {
  FREE_SHIPPING_THRESHOLD_EGP,
  STANDARD_SHIPPING_EGP,
} from "@/data/products";

export default function AboutPage() {
  const { lang, formatPrice } = useLanguage();
  const isAr = lang === "ar";

  const pillars = isAr
    ? [
        {
          num: "01",
          title: "قطن مصري ثقيل 480 GSM",
          body: "كل هودي في MooMoo مقصوص من قطن مصري ممشط بوزن 480 جم ليمنحك ملمسًا فخمًا وثباتًا في القصة البوكسي طوال اليوم.",
        },
        {
          num: "02",
          title: "تفاصيل عملية متقنة",
          body: "بناطيل كارجو بمفاصل ركبة مرنة، سوست معدنية مقاومة للطقس، وجيوب عملية مصممة للحركة اليومية في المدينة.",
        },
        {
          num: "03",
          title: "إصدارات محدودة ومرقمة",
          body: "ننتج كل مجموعة بكميات مدروسة لضمان التميز والجودة. عند نفاد أي إصدار يدخل أرشيف MooMoo ولا يُعاد طبعه.",
        },
        {
          num: "04",
          title: "قصات رجالية عصرية",
          body: "توازن دقيق بين أكتاف التيشيرتات البوكسي واتساع الكارجو لتناسب الإطلالة اليومية والليلية بكل سلاسة.",
        },
      ]
    : [
        {
          num: "01",
          title: "480 GSM EGYPTIAN COTTON",
          body: "Every MooMoo hoodie is milled from heavyweight 480 GSM combed cotton fleece engineered to hold crisp boxy structure all day.",
        },
        {
          num: "02",
          title: "FUNCTIONAL UTILITY",
          body: "Articulated cargo knees, weather-sealed storm zippers, and matte oxidized metal hardware built for real urban movement.",
        },
        {
          num: "03",
          title: "LIMITED NUMBERED DROPS",
          body: "We produce focused, small-batch capsules instead of mass overproduction. Once a Drop 001 piece sells through, it moves to the Archive.",
        },
        {
          num: "04",
          title: "MODERN MENSWEAR FIT",
          body: "Balanced shoulder proportions and relaxed silhouettes designed to transition cleanly from studio mornings to late-night streets.",
        },
      ];

  return (
    <div>
      {/* Store Story Hero */}
      <section
        id="story"
        className="bg-[#121212] text-[#F4F4F4] border-b border-[#262626]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 sm:py-20 relative">
          <Crosshair color="red" className="absolute top-6 end-8" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="font-mono-tech text-[11px] font-bold tracking-[0.12em] text-[#FF1A1A]">
                {isAr
                  ? "عن متجر MOOMOO® // القاهرة، مصر"
                  : "ABOUT MOOMOO® STORE // CAIRO, EGYPT"}
              </p>
              <h1 className="font-display-block text-5xl sm:text-7xl lg:text-[84px] mt-3 leading-[0.9]">
                {isAr ? (
                  <>
                    ملابس رجالية صُممت{" "}
                    <span className="text-[#FF1A1A]">لتعيش وتدوم.</span>
                  </>
                ) : (
                  <>
                    MENSWEAR BUILT TO{" "}
                    <span className="text-[#FF1A1A]">STAND APART.</span>
                  </>
                )}
              </h1>
              <p className="font-mono-tech text-xs sm:text-sm text-[#BDBDBD] max-w-2xl mt-6 leading-relaxed">
                {isAr
                  ? "تأسس متجر MOOMOO® في القاهرة عام 2027 ليقدم للرجل المصري ستريت وير بجودة خامات استثنائية، قصات مدروسة، وتجربة تسوق سريعة ومباشرة."
                  : "FOUNDED IN CAIRO IN 2027, MOOMOO® IS AN INDEPENDENT MENSWEAR LABEL DEDICATED TO HEAVYWEIGHT FABRICS, SHARP ARCHITECTURAL CUTS, AND UNCOMPROMISING STREETWEAR CRAFT."}
              </p>

              {/* Key Store Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10 pt-8 border-t border-[#262626] font-mono-tech">
                <div>
                  <p className="text-[10px] text-[#888888]">
                    {isAr ? "تأسيس البراند" : "ESTABLISHED"}
                  </p>
                  <p className="text-lg font-bold text-[#F4F4F4] mt-1">
                    {isAr ? "القاهرة 2027" : "CAIRO 2027"}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-[#888888]">
                    {isAr ? "وزن الفليس" : "CORE FLEECE"}
                  </p>
                  <p className="text-lg font-bold text-[#F4F4F4] mt-1">
                    480 GSM
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-[#888888]">
                    {isAr ? "مدة التوصيل" : "EGYPT DELIVERY"}
                  </p>
                  <p className="text-lg font-bold text-[#FF1A1A] mt-1">
                    48 – 72H
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-[#888888]">
                    {isAr ? "الاستبدال" : "EXCHANGE"}
                  </p>
                  <p className="text-lg font-bold text-[#F4F4F4] mt-1">
                    {isAr ? "14 يوم" : "14 DAYS"}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-[#2A2A2A] bg-[#1A1A1A] overflow-hidden aspect-[4/4.6]">
                <img
                  src="/images/editorial-2.jpg"
                  alt={isAr ? "استوديو MooMoo للملابس الرجالية" : "MooMoo Menswear Studio"}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Craftsmanship & Fabrics */}
      <section
        id="materials"
        className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 sm:py-20 border-b border-[#DCDCDC]"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono-tech text-[11px] font-bold text-[#FF1A1A] tracking-[0.1em]">
              {isAr ? "01 // الخامات والتصنيع" : "01 // CRAFT & FABRICS"}
            </p>
            <h2 className="font-display-block text-4xl sm:text-5xl text-[#121212] mt-1.5">
              {isAr
                ? "ليه جودة MooMoo مختلفة؟"
                : "WHAT GOES INTO EVERY PIECE."}
            </h2>
          </div>
          <Link
            href="/new-drop"
            className="font-mono-tech text-xs font-bold text-[#121212] hover:text-[#FF1A1A]"
          >
            {isAr ? "شوف إصدار 001 ←" : "EXPLORE DROP 001 →"}
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((item) => (
            <div
              key={item.num}
              className="border border-[#DCDCDC] bg-white p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <p className="font-mono-tech text-xs font-bold text-[#FF1A1A]">
                  {item.num} {"//"} {isAr ? "معيار" : "STANDARD"}
                </p>
                <h3 className="font-condensed-ui font-extrabold text-2xl text-[#121212] mt-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#555555] leading-relaxed mt-3">
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Showroom, Shipping & Customer Care */}
      <section
        id="store"
        className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 sm:py-20"
      >
        <div className="mb-10">
          <p className="font-mono-tech text-[11px] font-bold text-[#FF1A1A] tracking-[0.1em]">
            {isAr
              ? "02 // معلومات المتجر والخدمات"
              : "02 // STORE INFO & SERVICES"}
          </p>
          <h2 className="font-display-block text-4xl sm:text-5xl text-[#121212] mt-1.5">
            {isAr
              ? "المعرض، الشحن، وخدمة العملاء"
              : "SHOWROOM, SHIPPING & CARE."}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="border border-[#DCDCDC] bg-white p-6 space-y-3">
            <MapPin size={20} className="text-[#FF1A1A]" />
            <h3 className="font-condensed-ui font-extrabold text-xl text-[#121212]">
              {isAr ? "استوديو القاهرة" : "CAIRO SHOWROOM"}
            </h3>
            <p className="text-xs text-[#555555] leading-relaxed">
              {isAr
                ? "الزمالك — 14 شارع البرازيل، القاهرة. مفتوح يوميًا من 12 ظهرًا حتى 10 مساءً."
                : "14 Brazil St., Zamalek, Cairo. Open daily from 12:00 PM to 10:00 PM."}
            </p>
          </div>

          <div className="border border-[#DCDCDC] bg-white p-6 space-y-3">
            <Truck size={20} className="text-[#FF1A1A]" />
            <h3 className="font-condensed-ui font-extrabold text-xl text-[#121212]">
              {isAr ? "الشحن لجميع المحافظات" : "NATIONWIDE SHIPPING"}
            </h3>
            <p className="text-xs text-[#555555] leading-relaxed">
              {isAr
                ? `توصيل خلال 48–72 ساعة بتكلفة ${formatPrice(STANDARD_SHIPPING_EGP)}، ومجاني للطلبات فوق ${formatPrice(FREE_SHIPPING_THRESHOLD_EGP)}.`
                : `48–72 hour express delivery across Egypt for ${formatPrice(STANDARD_SHIPPING_EGP)}, complimentary over ${formatPrice(FREE_SHIPPING_THRESHOLD_EGP)}.`}
            </p>
          </div>

          <div className="border border-[#DCDCDC] bg-white p-6 space-y-3">
            <RefreshCw size={20} className="text-[#FF1A1A]" />
            <h3 className="font-condensed-ui font-extrabold text-xl text-[#121212]">
              {isAr ? "الاستبدال والمرتجع" : "14-DAY EXCHANGE"}
            </h3>
            <p className="text-xs text-[#555555] leading-relaxed">
              {isAr
                ? "تقدر تبدّل المقاس أو تسترجع أي قطعة بحالتها الأصلية خلال 14 يومًا من الاستلام."
                : "Seamless size exchange or return on unworn pieces with original tags within 14 days of delivery."}
            </p>
          </div>

          <div className="border border-[#DCDCDC] bg-white p-6 space-y-3">
            <Mail size={20} className="text-[#FF1A1A]" />
            <h3 className="font-condensed-ui font-extrabold text-xl text-[#121212]">
              {isAr ? "خدمة العملاء" : "CUSTOMER CARE"}
            </h3>
            <p className="text-xs text-[#555555] leading-relaxed">
              {isAr
                ? "تواصل معنا في أي وقت عبر البريد support@moomoo.eg أو إنستجرام @moomoo.eg."
                : "Reach our studio team anytime at support@moomoo.eg or via Instagram @moomoo.eg."}
            </p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-3 bg-[#121212] hover:bg-[#FF1A1A] text-[#F4F4F4] font-mono-tech text-xs font-bold tracking-[0.08em] px-8 py-4 transition-colors"
          >
            {isAr ? "تسوق كل القطع الآن ←" : "SHOP ALL MENSWEAR →"}
          </Link>
        </div>
      </section>
    </div>
  );
}
