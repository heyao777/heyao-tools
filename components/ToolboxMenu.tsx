"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { tools } from "@/data/tools";

export function ToolboxMenu() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
    }

    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  return (
    <div
      ref={root}
      className="relative w-full sm:w-auto"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          setOpen(false);
          trigger.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls="home-tool-links"
        onClick={() => setOpen((current) => !current)}
        className="inline-flex min-h-12 w-full items-center justify-between gap-4 rounded-lg border border-[#c6ceca] bg-white px-4 text-sm font-semibold text-[#075b4b] hover:bg-[#edf5f0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075b4b]"
      >
        工具箱
        <span aria-hidden="true" className={`size-1.5 shrink-0 border-b border-r border-current ${open ? "rotate-[225deg]" : "rotate-45"}`} />
      </button>
      <nav
        id="home-tool-links"
        aria-label="工具快捷入口"
        hidden={!open}
        className="mt-2 rounded-lg border border-[#d5dcd8] bg-white p-1.5 sm:absolute sm:left-0 sm:top-full sm:z-10 sm:w-72 sm:shadow-lg"
      >
        {tools.map(({ href, title, description }) => (
          <Link key={href} href={href} onClick={() => setOpen(false)} className="block rounded-md px-3 py-2.5 hover:bg-[#edf5f0] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#075b4b]">
            <span className="block text-sm font-semibold text-[#17221e]">{title}</span>
            <span className="mt-0.5 block text-sm text-[#51605a]">{description}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
