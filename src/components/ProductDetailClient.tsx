"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { CATEGORY_LABELS, type Product, type SizeOption } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { Crosshair } from "@/components/Crosshair";

export function ProductDetailClient({ product }: { product: Product }) {
  const [selectedSize, setSelectedSize] = useState<SizeOption>("L");
  const [activeView, setActiveView] = useState<"studio" | "editorial">(
    "studio"
  );
  const [addedFeedback, setAddedFeedback] = useState(false);
  const { addItem } = useCart();
  const { lang, formatPrice } = useLanguage();
  const isAr = lang === "ar";

  const currentImage =
    activeView === "editorial" && product.editorialImage
      ? product.editorialImage
      : product.image;

  const handleAdd = () => {
    addItem(product, selectedSize, 1);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const specs = isAr ? product.specsAr : product.specs;

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-8 sm:py-12">
      {/* Breadcrumb */}
      <div className="mb-6 flex items-center justify-between font-mono-tech text-[11px]">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-[#555555] hover:text-[#121212]"
        >
          {isAr ? <ArrowRight size={14} /> : <ArrowLeft size={14} />}
          <span>{isAr ? "العودة للمتجر" : "BACK TO SHOP"}</span>
        </Link>
        <span className="text-[#777777]">
          {isAr ? product.dropAr : product.drop} /{" "}
          {isAr
            ? CATEGORY_LABELS[product.category].ar
            : product.category.toUpperCase()}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Studio & Editorial Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative bg-[#E6E6E6] border border-[#DCDCDC] aspect-[4/4.5] overflow-hidden">
            {product.isNew && (
              <span className="absolute top-4 start-4 z-10 font-mono-tech text-[10px] font-bold text-[#FF1A1A] bg-[#F4F4F4] px-2.5 py-1 border border-[#DCDCDC]">
                {isAr
                  ? `جديد // ${product.dropAr}`
                  : `NEW // ${product.drop}`}
              </span>
            )}
            <Crosshair color="red" className="absolute top-4 end-4 z-10" />
            <img
              src={currentImage}
              alt={isAr ? product.nameAr : product.name}
              className="w-full h-full object-cover object-center"
            />
          </div>

          {product.editorialImage && (
            <div className="grid grid-cols-2 gap-3 max-w-xs">
              <button
                type="button"
                onClick={() => setActiveView("studio")}
                className={`border p-1 bg-[#E6E6E6] cursor-pointer transition-colors ${
                  activeView === "studio"
                    ? "border-[#FF1A1A]"
                    : "border-[#DCDCDC] opacity-70 hover:opacity-100"
                }`}
              >
                <img
                  src={product.image}
                  alt="Studio view"
                  className="w-full aspect-square object-cover"
                />
                <span className="block font-mono-tech text-[9px] py-1 text-center">
                  {isAr ? "01 / الاستوديو" : "01 / STUDIO"}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setActiveView("editorial")}
                className={`border p-1 bg-[#E6E6E6] cursor-pointer transition-colors ${
                  activeView === "editorial"
                    ? "border-[#FF1A1A]"
                    : "border-[#DCDCDC] opacity-70 hover:opacity-100"
                }`}
              >
                <img
                  src={product.editorialImage}
                  alt="Editorial view"
                  className="w-full aspect-square object-cover"
                />
                <span className="block font-mono-tech text-[9px] py-1 text-center">
                  {isAr ? "02 / على الموديل" : "02 / EDITORIAL"}
                </span>
              </button>
            </div>
          )}
        </div>

        {/* Right: Technical Details & Purchase Panel */}
        <div className="lg:col-span-5 border border-[#DCDCDC] bg-white p-6 sm:p-8 space-y-6">
          <div>
            <p className="font-mono-tech text-[11px] font-bold text-[#FF1A1A] tracking-[0.1em]">
              {isAr ? product.dropAr : product.drop} — {product.gsm}
            </p>
            <h1 className="font-display-block text-4xl sm:text-5xl text-[#121212] mt-2 leading-[0.95]">
              {isAr ? product.nameAr : product.name}
            </h1>
            <p className="font-mono-tech text-xs text-[#666666] mt-2">
              {isAr ? product.colorwayAr : product.colorway}
            </p>
            <p className="font-mono-tech text-2xl font-bold text-[#121212] mt-4">
              {formatPrice(product.price)}
            </p>
          </div>

          <p className="text-sm text-[#333333] leading-relaxed border-t border-[#EAEAEA] pt-5">
            {isAr ? product.descriptionAr : product.description}
          </p>

          {/* Size Selector */}
          <div className="pt-2">
            <div className="flex items-center justify-between mb-2.5 font-mono-tech text-[11px]">
              <span className="text-[#666666]">
                {isAr ? "اختر المقاس" : "SELECT SIZE"}
              </span>
              <span className="font-bold text-[#121212]">
                {isAr ? product.fitAr : product.fit}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 font-mono-tech text-xs font-bold border transition-colors cursor-pointer ${
                      active
                        ? "bg-[#FF1A1A] border-[#FF1A1A] text-white"
                        : "bg-[#F4F4F4] border-[#D4D4D4] text-[#121212] hover:border-[#121212]"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Add to Bag Button */}
          <button
            type="button"
            onClick={handleAdd}
            className="w-full bg-[#121212] hover:bg-[#FF1A1A] text-[#F4F4F4] font-mono-tech text-xs font-bold tracking-[0.08em] py-4 px-5 flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            {addedFeedback ? (
              <>
                <Check size={15} />
                <span>
                  {isAr
                    ? `تمت الإضافة للسلة — مقاس ${selectedSize}`
                    : `ADDED TO BAG — SIZE ${selectedSize}`}
                </span>
              </>
            ) : (
              <span>
                {isAr
                  ? `أضف إلى السلة — ${formatPrice(product.price)}`
                  : `ADD TO BAG — ${formatPrice(product.price)}`}
              </span>
            )}
          </button>

          {/* Specs Table */}
          <div className="border-t border-[#EAEAEA] pt-5 space-y-2.5">
            <p className="font-mono-tech text-[10px] font-bold text-[#121212] tracking-[0.08em]">
              {isAr ? "مواصفات القطعة" : "GARMENT SPECIFICATIONS"}
            </p>
            <ul className="space-y-1.5 font-mono-tech text-[11px] text-[#555555]">
              {specs.map((spec) => (
                <li key={spec} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#FF1A1A] inline-block shrink-0" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Size Guide */}
          <div className="border-t border-[#EAEAEA] pt-5">
            <p className="font-mono-tech text-[10px] font-bold text-[#121212] tracking-[0.08em] mb-3">
              {isAr ? "دليل المقاسات الرجالي (سم)" : "MENSWEAR FIT GUIDE (CM)"}
            </p>
            <div className="grid grid-cols-4 border border-[#E0E0E0] font-mono-tech text-[10px] text-center">
              <div className="bg-[#F4F4F4] p-2 font-bold border-b border-e border-[#E0E0E0]">
                {isAr ? "المقاس" : "SIZE"}
              </div>
              <div className="bg-[#F4F4F4] p-2 font-bold border-b border-e border-[#E0E0E0]">
                {isAr ? "الصدر" : "CHEST"}
              </div>
              <div className="bg-[#F4F4F4] p-2 font-bold border-b border-e border-[#E0E0E0]">
                {isAr ? "الطول" : "LENGTH"}
              </div>
              <div className="bg-[#F4F4F4] p-2 font-bold border-b border-[#E0E0E0]">
                {isAr ? "الكتف" : "SHOULDER"}
              </div>
              {[
                ["S", "58", "68", "54"],
                ["M", "61", "71", "56"],
                ["L", "64", "74", "58"],
                ["XL", "67", "77", "60"],
              ].map((row) => (
                <React.Fragment key={row[0]}>
                  <div className="p-2 border-e border-[#EFEFEF] font-bold">
                    {row[0]}
                  </div>
                  <div className="p-2 border-e border-[#EFEFEF] text-[#555555]">
                    {row[1]}
                  </div>
                  <div className="p-2 border-e border-[#EFEFEF] text-[#555555]">
                    {row[2]}
                  </div>
                  <div className="p-2 text-[#555555]">{row[3]}</div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
