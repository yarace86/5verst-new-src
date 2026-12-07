import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import clsx from 'classnames';

import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";

import "@/styles/globals.css";

const montserrat = Montserrat({ subsets: ["cyrillic"] });

export const metadata: Metadata = {
  title: "5 вёрст – Суббота, утро, парк, 5 км!",
  description:
    "5 вёрст – еженедельные бесплатные старты. Участвовать может каждый! Дистанцию можно пройти или пробежать. Ваш темп и уровень подготовки совершенно не важен.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const bodyClass = clsx(montserrat.className, 'flex flex-col min-h-screen')
  return (
    <html lang="en">
      <body className={bodyClass}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
