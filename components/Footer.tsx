"use client";

import { usePathname } from "next/navigation";

export function Footer() {
  const pathname = usePathname();
  if (pathname === "/" || pathname === "/tools" || pathname.startsWith("/tools/")) return null;

  return (
    <footer className="border-t border-[#D8E7E1] bg-white/82 backdrop-blur">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-3 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-semibold text-[#063F3A]">河妖 HeYao Tools</p>
        <p>把重复的文字处理流程沉淀成稳定、清爽、可复制的个人效率工具。</p>
      </div>
    </footer>
  );
}
