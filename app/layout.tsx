import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "河妖 HeYao Tools",
  description: "一个为个人学习、写作、求职和 AI 使用场景打造的中文效率工具箱。",
  icons: {
    icon: "/heyao-mark.svg",
    shortcut: "/heyao-mark.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
