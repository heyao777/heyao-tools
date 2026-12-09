"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { tools } from "@/data/tools";

export function ToolboxTabs() {
  const pathname = usePathname();

  return (
    <nav aria-label="工具箱" className="mb-6 mt-5 flex flex-wrap gap-x-6 border-b border-[#c6ceca] sm:gap-x-8">
      {tools.map(({ title, href }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`inline-flex min-h-12 items-center border-b-[3px] px-1 text-base font-semibold outline-offset-[-3px] focus-visible:outline-2 focus-visible:outline-[#075b4b] sm:px-3 ${active ? "border-[#075b4b] text-[#075b4b]" : "border-transparent text-[#44534d] hover:text-[#075b4b]"}`}
          >
            {title}
          </Link>
        );
      })}
    </nav>
  );
}
