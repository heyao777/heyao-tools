"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Header() {
  const pathname = usePathname();
  if (pathname === "/") return null;

  const inToolbox = pathname === "/tools" || pathname.startsWith("/tools/");

  return (
    <header className="border-b border-[#c6ceca] bg-[#f8f9f8] text-[#17221e]">
      <div className="mx-auto flex min-h-16 max-w-[82rem] flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-2 sm:px-8">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2.5 rounded-md text-base font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075b4b] sm:text-lg">
          <Image src="/heyao-mark.svg" width={34} height={34} alt="" />
          <span>河妖 HeYao Tools</span>
        </Link>
        <nav aria-label="站点导航" className="flex flex-wrap items-center gap-x-4 text-sm font-semibold">
          {!inToolbox && <Link href="/tools" className="py-2 hover:underline">工具箱</Link>}
          <Link href="/" className="py-2 hover:underline">返回首页</Link>
        </nav>
      </div>
    </header>
  );
}
