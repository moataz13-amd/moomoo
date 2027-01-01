import type { Metadata } from "next";
import {
  Anton,
  Barlow_Condensed,
  Cairo,
  Inter,
  JetBrains_Mono,
  Permanent_Marker,
} from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
});

const barlowCondensed = Barlow_Condensed({
  weight: ["600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-barlow-condensed",
});

const cairo = Cairo({
  weight: ["500", "600", "700", "800", "900"],
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

const permanentMarker = Permanent_Marker({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-permanent-marker",
});

export const metadata: Metadata = {
  title: "MOOMOO® — Menswear Streetwear System | SS27 Drop 001",
  description:
    "MOOMOO® Menswear Streetwear E-Commerce. Heavyweight 480 GSM fleece, technical utility cargos, and architectural silhouettes. Prices in EGP (ج.م).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${anton.variable} ${barlowCondensed.variable} ${cairo.variable} ${inter.variable} ${jetbrainsMono.variable} ${permanentMarker.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F4F4F4] text-[#121212] selection:bg-[#FF1A1A] selection:text-white">
        <LanguageProvider>
          <CartProvider>
            <Navbar />
            <CartDrawer />
            <main className="flex-1">{children}</main>
            <Footer />
          </CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
