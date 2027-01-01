"use client";

import React from "react";
import Link from "next/link";
import { Minus, Plus, Trash2, ArrowRight, ArrowLeft } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import {
  FREE_SHIPPING_THRESHOLD_EGP,
  STANDARD_SHIPPING_EGP,
} from "@/data/products";

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal, totalItems } = useCart();
  const { lang, formatPrice } = useLanguage();
  const isAr = lang === "ar";

  const shipping =
    subtotal >= FREE_SHIPPING_THRESHOLD_EGP || subtotal === 0
      ? 0
      : STANDARD_SHIPPING_EGP;
  const total = subtotal + shipping;

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 sm:py-16">
      <div className="border-b border-[#DCDCDC] pb-6 flex items-end justify-between">
        <div>
          <p className="font-mono-tech text-[11px] font-bold text-[#FF1A1A]">
            {isAr ? "السلة // مراجعة الطلب" : "BAG // REVIEW ORDER"}
          </p>
          <h1 className="font-display-block text-5xl sm:text-6xl text-[#121212] mt-1">
            {isAr
              ? `سلة التسوق (${totalItems})`
              : `SHOPPING BAG (${totalItems})`}
          </h1>
        </div>
        <Link
          href="/shop"
          className="font-mono-tech text-xs font-bold text-[#121212] hover:text-[#FF1A1A]"
        >
          {isAr ? "متابعة التسوق ←" : "CONTINUE SHOPPING →"}
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="py-20 text-center border border-[#DCDCDC] bg-white mt-8">
          <p className="font-mono-tech text-xs text-[#777777]">
            {isAr ? "سلة التسوق فارغة حاليًا" : "YOUR BAG IS CURRENTLY EMPTY"}
          </p>
          <h2 className="font-display-block text-4xl text-[#121212] mt-2">
            {isAr ? "اختر إطلالتك الآن" : "BUILD YOUR UNIFORM"}
          </h2>
          <Link
            href="/shop"
            className="mt-6 inline-flex items-center gap-2 bg-[#121212] hover:bg-[#FF1A1A] text-[#F4F4F4] font-mono-tech text-xs font-bold px-6 py-3.5 transition-colors"
          >
            <span>{isAr ? "تسوق إصدار 001" : "SHOP DROP 001"}</span>
            {isAr ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8 items-start">
          {/* Items List */}
          <div className="lg:col-span-8 border border-[#DCDCDC] bg-white divide-y divide-[#EAEAEA]">
            {items.map((item) => (
              <div
                key={`${item.product.id}-${item.size}`}
                className="p-5 sm:p-6 flex flex-col sm:flex-row gap-5 sm:items-center justify-between"
              >
                <div className="flex gap-4 items-center">
                  <Link
                    href={`/product/${item.product.slug}`}
                    className="w-24 h-28 bg-[#E6E6E6] border border-[#DCDCDC] shrink-0 overflow-hidden"
                  >
                    <img
                      src={item.product.image}
                      alt={isAr ? item.product.nameAr : item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  <div>
                    <Link
                      href={`/product/${item.product.slug}`}
                      className="font-condensed-ui font-extrabold text-xl text-[#121212] hover:text-[#FF1A1A]"
                    >
                      {isAr ? item.product.nameAr : item.product.name}
                    </Link>
                    <p className="font-mono-tech text-[11px] text-[#666666] mt-1">
                      {isAr ? item.product.colorwayAr : item.product.colorway}{" "}
                      {"//"} {isAr ? "مقاس" : "SIZE"}{" "}
                      <span className="font-bold text-[#121212]">
                        {item.size}
                      </span>
                    </p>
                    <p className="font-mono-tech text-xs font-bold text-[#121212] mt-2">
                      {formatPrice(item.product.price)}{" "}
                      {isAr ? "للقطعة" : "EACH"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6">
                  <div className="inline-flex items-center border border-[#CCCCCC]">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(
                          item.product.id,
                          item.size,
                          item.quantity - 1
                        )
                      }
                      className="w-9 h-9 flex items-center justify-center hover:bg-[#121212] hover:text-white transition-colors cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="w-10 text-center font-mono-tech text-xs font-bold">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(
                          item.product.id,
                          item.size,
                          item.quantity + 1
                        )
                      }
                      className="w-9 h-9 flex items-center justify-center hover:bg-[#121212] hover:text-white transition-colors cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus size={12} />
                    </button>
                  </div>

                  <p className="font-mono-tech text-sm font-bold min-w-[84px] text-end">
                    {formatPrice(item.product.price * item.quantity)}
                  </p>

                  <button
                    type="button"
                    onClick={() => removeItem(item.product.id, item.size)}
                    className="text-[#888888] hover:text-[#FF1A1A] cursor-pointer"
                    aria-label="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Box */}
          <div className="lg:col-span-4 border border-[#121212] bg-white p-6 sm:p-8 space-y-5">
            <p className="font-mono-tech text-[11px] font-bold text-[#FF1A1A]">
              {isAr ? "ملخص الطلب" : "ORDER SUMMARY"}
            </p>
            <div className="space-y-3 font-mono-tech text-xs border-b border-[#EAEAEA] pb-5">
              <div className="flex justify-between">
                <span className="text-[#666666]">
                  {isAr ? "الإجمالي الفرعي" : "SUBTOTAL"}
                </span>
                <span className="font-bold">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#666666]">
                  {isAr ? "الشحن السريع" : "EXPRESS SHIPPING"}
                </span>
                <span className="font-bold">
                  {shipping === 0
                    ? isAr
                      ? "مجاني"
                      : "COMPLIMENTARY"
                    : formatPrice(shipping)}
                </span>
              </div>
            </div>
            <div className="flex justify-between font-mono-tech text-base font-bold">
              <span>{isAr ? "الإجمالي" : "TOTAL"}</span>
              <span>{formatPrice(total)}</span>
            </div>
            <Link
              href="/checkout"
              className="w-full bg-[#121212] hover:bg-[#FF1A1A] text-[#F4F4F4] font-mono-tech text-xs font-bold tracking-[0.08em] py-4 px-5 flex items-center justify-between transition-colors"
            >
              <span>{isAr ? "إتمام الطلب" : "PROCEED TO CHECKOUT"}</span>
              <span>{isAr ? "←" : "→"}</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
