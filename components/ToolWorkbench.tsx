import type { ReactNode } from "react";

export const workbenchField = "w-full rounded-lg border border-[#c6ceca] bg-white px-3 py-2.5 text-base leading-7 text-[#17221e] placeholder:text-[#65716b] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#075b4b]";
export const workbenchAction = "inline-flex min-h-12 items-center justify-center rounded-lg bg-[#075b4b] px-5 text-base font-semibold text-white hover:bg-[#064c40] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075b4b]";
export const workbenchTextAction = "inline-flex min-h-11 items-center rounded-md px-2 text-sm font-semibold text-[#075b4b] hover:bg-[#e7f0eb] focus-visible:outline-2 focus-visible:outline-[#075b4b]";

export function ToolWorkbench({
  input,
  output,
  details,
  detailsLabel,
}: {
  input: ReactNode;
  output: ReactNode;
  details?: ReactNode;
  detailsLabel: string;
}) {
  return (
    <div className="rounded-lg border border-[#c6ceca] bg-white">
      <div className="grid md:grid-cols-2">
        <section aria-label="输入" className="min-w-0 p-4 sm:p-6">
          {input}
        </section>
        <section aria-label="结果" className={`min-w-0 border-t border-[#c6ceca] bg-[#eef4f0] p-4 sm:p-6 md:rounded-tr-lg md:border-l md:border-t-0 ${details ? "" : "rounded-b-lg md:rounded-bl-none"}`}>
          {output}
        </section>
      </div>
      {details && (
        <details className="group border-t border-[#c6ceca]">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-b-lg px-4 py-3 text-sm font-semibold text-[#075b4b] hover:bg-[#f3f7f5] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#075b4b] sm:px-6 [&::-webkit-details-marker]:hidden">
            {detailsLabel}
            <span aria-hidden="true" className="mr-1 size-2 shrink-0 rotate-45 border-b-2 border-r-2 border-current group-open:rotate-[225deg]" />
          </summary>
          <div className="px-4 pb-5 pt-2 sm:px-6">{details}</div>
        </details>
      )}
    </div>
  );
}
