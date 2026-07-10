import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import { CartProvider } from "@/components/CartContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ClientLayoutWrapper } from "@/components/ClientLayoutWrapper";

export const metadata: Metadata = {
  title: "KIMIKO — Доставка Суши и Роллов в Ахангаране",
  description: "Заказывайте изысканные японские роллы и суши KIMIKO в Ахангаране с быстрой доставкой. Свежие ингредиенты, акции и комбо-наборы.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <CartProvider>
          <ClientLayoutWrapper>
            <Header />
            <main className="flex-grow">{children}</main>
            <Footer />
          </ClientLayoutWrapper>
        </CartProvider>
      </body>
    </html>
  );
}
