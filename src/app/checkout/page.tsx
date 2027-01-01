"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import {
  FREE_SHIPPING_THRESHOLD_EGP,
  STANDARD_SHIPPING_EGP,
} from "@/data/products";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const { lang, formatPrice } = useLanguage();
  const isAr = lang === "ar";

  const [submitted, setSubmitted] = useState(false);
  const [orderNumber] = useState(
    () => `MM-${Math.floor(100000 + Math.random() * 900000)}`
  );
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");

  const shipping =
    subtotal >= FREE_SHIPPING_THRESHOLD_EGP || subtotal === 0
      ? 0
      : STANDARD_SHIPPING_EGP;
  const total = subtotal + shipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    clearCart();
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-8 py-16">
        <div className="border border-[#121212] bg-white p-8 sm:p-12 text-center space-y-5">
          <CheckCircle2 size={40} className="mx-auto text-[#FF1A1A]" />
          <p className="font-mono-tech text-xs font-bold text-[#FF1A1A] tracking-[0.1em]">
            {isAr ? `تم تأكيد الطلب // ${orderNumber}` : `ORDER CONFIRMED // ${orderNumber}`}
          </p>
          <h1 className="font-display-block text-5xl text-[#121212]">
            {isAr
              ? `شكرًا لك، ${fullName || "عميلنا"}`
              : `THANK YOU, ${fullName ? fullName.toUpperCase() : "MEMBER"}.`}
          </h1>
          <p className="font-mono-tech text-xs text-[#666666] leading-relaxed">
            {isAr ? (
              <>
                جاري تجهيز طلبك من MOOMOO® للشحن إلى{" "}
                <span className="text-[#121212] font-bold">
                  {address || "عنوانك"}، {city || "القاهرة"}
                </span>
                . تم إرسال تفاصيل الفاتورة إلى {email || "بريدك الإلكتروني"}.
              </>
            ) : (
              <>
                YOUR MOOMOO® DROP 001 ORDER IS BEING PREPARED FOR DISPATCH TO{" "}
                <span className="text-[#121212] font-bold">
                  {address || "YOUR ADDRESS"}, {city || "CAIRO"}
                </span>
                . RECEIPT SENT TO {email || "YOUR EMAIL"}.
              </>
            )}
          </p>
          <div className="pt-4">
            <Link
              href="/shop"
              className="inline-block bg-[#121212] hover:bg-[#FF1A1A] text-[#F4F4F4] font-mono-tech text-xs font-bold px-6 py-3.5 transition-colors"
            >
              {isAr ? "العودة للمتجر ←" : "RETURN TO STOREFRONT →"}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 sm:py-16">
      <div className="border-b border-[#DCDCDC] pb-6 mb-8">
        <p className="font-mono-tech text-[11px] font-bold text-[#FF1A1A]">
          {isAr ? "إتمام الطلب // شحن سريع داخل مصر" : "CHECKOUT // SECURE DISPATCH"}
        </p>
        <h1 className="font-display-block text-5xl sm:text-6xl text-[#121212] mt-1">
          {isAr ? "تأكيد الطلب" : "COMPLETE ORDER"}
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="border border-[#DCDCDC] bg-white p-12 text-center">
          <p className="font-mono-tech text-xs text-[#666666]">
            {isAr ? "لا توجد قطع في السلة لإتمام الطلب." : "NO ITEMS IN BAG TO CHECKOUT."}
          </p>
          <Link
            href="/shop"
            className="mt-5 inline-block bg-[#121212] text-[#F4F4F4] font-mono-tech text-xs px-6 py-3"
          >
            {isAr ? "تصفح إصدار 001 ←" : "BROWSE DROP 001 →"}
          </Link>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left Form */}
          <div className="lg:col-span-7 border border-[#DCDCDC] bg-white p-6 sm:p-8 space-y-6">
            <div>
              <p className="font-mono-tech text-xs font-bold text-[#121212] mb-4">
                {isAr ? "01 // بيانات التواصل والشحن" : "01 // CONTACT & SHIPPING"}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={isAr ? "الاسم بالكامل" : "FULL NAME"}
                  className="border border-[#D4D4D4] px-3.5 py-3 font-mono-tech text-xs focus:outline-none focus:border-[#121212]"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={isAr ? "البريد الإلكتروني" : "EMAIL ADDRESS"}
                  className="border border-[#D4D4D4] px-3.5 py-3 font-mono-tech text-xs focus:outline-none focus:border-[#121212]"
                />
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={isAr ? "العنوان بالتفصيل" : "STREET ADDRESS"}
                  className="sm:col-span-2 border border-[#D4D4D4] px-3.5 py-3 font-mono-tech text-xs focus:outline-none focus:border-[#121212]"
                />
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder={isAr ? "المحافظة / المدينة" : "CITY / GOVERNORATE"}
                  className="border border-[#D4D4D4] px-3.5 py-3 font-mono-tech text-xs focus:outline-none focus:border-[#121212]"
                />
                <input
                  type="tel"
                  required
                  placeholder={isAr ? "رقم الموبايل" : "PHONE NUMBER"}
                  className="border border-[#D4D4D4] px-3.5 py-3 font-mono-tech text-xs focus:outline-none focus:border-[#121212]"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-[#EAEAEA]">
              <p className="font-mono-tech text-xs font-bold text-[#121212] mb-4">
                {isAr ? "02 // بيانات الدفع" : "02 // PAYMENT DETAILS"}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder={
                    isAr
                      ? "رقم البطاقة (0000 0000 0000 0000)"
                      : "CARD NUMBER (0000 0000 0000 0000)"
                  }
                  className="sm:col-span-2 border border-[#D4D4D4] px-3.5 py-3 font-mono-tech text-xs focus:outline-none focus:border-[#121212]"
                />
                <input
                  type="text"
                  required
                  placeholder="MM / YY"
                  className="border border-[#D4D4D4] px-3.5 py-3 font-mono-tech text-xs focus:outline-none focus:border-[#121212]"
                />
                <input
                  type="text"
                  required
                  placeholder="CVC"
                  className="border border-[#D4D4D4] px-3.5 py-3 font-mono-tech text-xs focus:outline-none focus:border-[#121212]"
                />
              </div>
            </div>
          </div>

          {/* Right Summary */}
          <div className="lg:col-span-5 border border-[#121212] bg-white p-6 sm:p-8 space-y-5">
            <p className="font-mono-tech text-[11px] font-bold text-[#FF1A1A]">
              {isAr ? `القطع في السلة (${items.length})` : `BAG ITEMS (${items.length})`}
            </p>
            <div className="space-y-3 border-b border-[#EAEAEA] pb-4">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}`}
                  className="flex items-center justify-between font-mono-tech text-xs"
                >
                  <div>
                    <p className="font-bold text-[#121212]">
                      {isAr ? item.product.nameAr : item.product.name} ×{" "}
                      {item.quantity}
                    </p>
                    <p className="text-[10px] text-[#666666]">
                      {isAr ? `مقاس ${item.size}` : `SIZE ${item.size}`}
                    </p>
                  </div>
                  <span className="font-bold">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2 font-mono-tech text-xs border-b border-[#EAEAEA] pb-4">
              <div className="flex justify-between">
                <span className="text-[#666666]">
                  {isAr ? "الإجمالي الفرعي" : "SUBTOTAL"}
                </span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#666666]">
                  {isAr ? "الشحن" : "SHIPPING"}
                </span>
                <span>
                  {shipping === 0
                    ? isAr
                      ? "مجاني"
                      : "FREE"
                    : formatPrice(shipping)}
                </span>
              </div>
            </div>

            <div className="flex justify-between font-mono-tech text-base font-bold">
              <span>{isAr ? "الإجمالي المطلوب" : "TOTAL DUE"}</span>
              <span>{formatPrice(total)}</span>
            </div>

            <button
              type="submit"
              className="w-full bg-[#121212] hover:bg-[#FF1A1A] text-[#F4F4F4] font-mono-tech text-xs font-bold tracking-[0.08em] py-4 transition-colors cursor-pointer"
            >
              {isAr
                ? `تأكيد الطلب — ${formatPrice(total)} ←`
                : `PLACE ORDER — ${formatPrice(total)} →`}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
