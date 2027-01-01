"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { Product, SizeOption } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { Crosshair } from "./Crosshair";

interface FeaturedSpotlightProps {
  product: Product;
}

export function FeaturedSpotlight({ product }: FeaturedSpotlightProps) {
  const [selectedSize, setSelectedSize] = useState<SizeOption>("L");
  const { addItem } = useCart();
  const { lang, formatPrice } = useLanguage();
  const isAr = lang === "ar";

  return (
    <div className="border border-[#D8D8D8] bg-[#F4F4F4] grid grid-cols-1 md:grid-cols-12 relative">
      {/* Registration crosshairs */}
      <Crosshair color="muted" className="absolute -top-1.5 -left-1.5" />
      <Crosshair color="muted" className="absolute -top-1.5 -right-1.5" />

      {/* Product Studio Visual */}
      <Link
        href={`/product/${product.slug}`}
        className="md:col-span-5 bg-[#E6E6E6] border-b md:border-b-0 md:border-e border-[#D8D8D8] overflow-hidden group relative aspect-[4/4.2]"
      >
        <span className="absolute top-3 start-3 z-10 font-mono-tech text-[9px] font-bold tracking-[0.1em] text-[#FF1A1A] bg-[#F4F4F4]/90 px-2 py-0.5 border border-[#DCDCDC]">
          {isAr
            ? `قطعة مميزة // ${product.dropAr}`
            : `FLAGSHIP // ${product.drop}`}
        </span>
        <img
          src={product.image}
          alt={isAr ? product.nameAr : product.name}
          className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
        />
      </Link>

      {/* Interactive Spec & Quick Buy */}
      <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-condensed-ui font-extrabold text-2xl sm:text-3xl text-[#121212] tracking-tight leading-none">
                {isAr ? product.nameAr : product.name}
              </h3>
              <p className="font-mono-tech text-[11px] text-[#666666] mt-2">
                {isAr ? product.dropAr : product.drop} — {product.gsm}
              </p>
              <p className="font-mono-tech text-[11px] text-[#888888]">
                {isAr ? product.colorwayAr : product.colorway}
              </p>
            </div>
            <Link
              href={`/product/${product.slug}`}
              className="font-mono-tech text-[10px] text-[#121212] hover:text-[#FF1A1A] underline underline-offset-4 shrink-0"
            >
              {isAr ? "المواصفات ←" : "FULL SPECS →"}
            </Link>
          </div>

          <p className="font-mono-tech text-xl font-bold text-[#121212] mt-5">
            {formatPrice(product.price)}
          </p>

          {/* Size Selector */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono-tech text-[10px] text-[#666666] tracking-[0.08em]">
                {isAr ? "اختر المقاس" : "SELECT SIZE"}
              </span>
              <span className="font-mono-tech text-[10px] text-[#121212] font-bold">
                {selectedSize} — {isAr ? product.fitAr : product.fit}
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
                    className={`py-2.5 font-mono-tech text-xs font-bold border transition-colors cursor-pointer ${
                      active
                        ? "bg-[#FF1A1A] border-[#FF1A1A] text-white"
                        : "bg-white border-[#CCCCCC] text-[#121212] hover:border-[#121212]"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary Add to Bag CTA */}
          <button
            type="button"
            onClick={() => addItem(product, selectedSize, 1)}
            className="mt-5 w-full bg-[#121212] hover:bg-[#FF1A1A] text-[#F4F4F4] font-mono-tech text-xs font-bold tracking-[0.08em] py-3.5 px-5 transition-colors cursor-pointer"
          >
            {isAr
              ? `أضف إلى السلة — ${formatPrice(product.price)}`
              : `ADD TO BAG — ${formatPrice(product.price)}`}
          </button>
        </div>

        {/* Spec Stack */}
        <div className="mt-6 pt-5 border-t border-[#DCDCDC] space-y-1 font-mono-tech text-[10px] text-[#666666] tracking-[0.04em]">
          <p>{isAr ? `فليس ${product.gsm}` : `${product.gsm} FLEECE`}</p>
          <p>{isAr ? product.fitAr : product.fit}</p>
          <p>{isAr ? product.finishAr : product.finish}</p>
        </div>
      </div>
    </div>
  );
}
