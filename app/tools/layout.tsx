import type { ReactNode } from "react";
import { ToolboxTabs } from "@/components/ToolboxTabs";

export default function ToolsLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-[calc(100svh-4rem)] bg-[#f8f9f8] text-[#17221e]">
      <div className="mx-auto max-w-[74rem] px-5 pb-14 pt-8 sm:px-8 sm:pt-11">
        <h1 className="text-[1.875rem] font-bold leading-tight sm:text-[2.25rem]">工具箱</h1>
        <ToolboxTabs />
        {children}
      </div>
    </main>
  );
}
