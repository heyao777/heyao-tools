"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { generateHomePrompt, type PromptDetails } from "@/lib/home-prompt";

const emptyDetails = { background: "", constraints: "" };
const fieldClass = "w-full rounded-lg border border-[#c6ceca] bg-white px-4 py-3 text-base leading-7 text-[#17221e] placeholder:text-[#65716b] focus-visible:border-[#075b4b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075b4b]";
const subtleButton = "inline-flex min-h-11 min-w-20 items-center justify-center rounded-lg border border-[#c6ceca] bg-white px-4 text-sm font-semibold text-[#075b4b] hover:bg-[#edf5f0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075b4b] disabled:opacity-50";

export default function Home() {
  const [input, setInput] = useState("");
  const [details, setDetails] = useState<PromptDetails>(emptyDetails);
  const [result, setResult] = useState<{
    prompt: string;
    summary: string;
    input: string;
    details: PromptDetails;
  } | null>(null);
  const [error, setError] = useState("");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const stale = result && (result.input !== input.trim() ||
    result.details.background !== details.background || result.details.constraints !== details.constraints);

  function generate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!input.trim()) {
      setError("请先输入你的需求。");
      event.currentTarget.querySelector("textarea")?.focus();
      return;
    }
    setResult({ ...generateHomePrompt(input, details), input: input.trim(), details });
    setError("");
    setCopyStatus("idle");
  }

  async function copyResult() {
    if (!result?.prompt.trim()) return;
    try {
      await navigator.clipboard.writeText(result.prompt);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  }

  return (
    <main className="min-h-svh bg-[#f8f9f8] px-5 pb-16 pt-20 text-[#17221e] sm:px-8 sm:pt-24 lg:pt-36">
      <div className="mx-auto w-full max-w-[42rem]">
        <h1 className="mb-8 flex items-center justify-center gap-3 text-center text-2xl font-bold sm:mb-10 sm:text-[2rem]">
          <Image src="/heyao-mark.svg" width={42} height={42} alt="" />
          <span>河妖 HeYao Tools</span>
        </h1>

        <form id="prompt-form" onSubmit={generate}>
          <label className="sr-only" htmlFor="prompt-input">你希望 AI 帮你做什么？</label>
          <textarea
            id="prompt-input"
            rows={5}
            className={`${fieldClass} block min-h-36 resize-y`}
            placeholder="你希望 AI 帮你做什么？"
            value={input}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "prompt-error" : undefined}
            onChange={(event) => {
              setInput(event.target.value);
              setError("");
            }}
          />
          {error && <p id="prompt-error" role="alert" className="mt-2 text-sm text-[#a02e26]">{error}</p>}
          <div className="mt-4 flex justify-end sm:mt-5">
            <button type="submit" className="min-h-12 w-full rounded-lg bg-[#075b4b] px-6 text-base font-semibold text-white hover:bg-[#064c40] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075b4b] sm:w-auto sm:min-w-40">
              生成提示词
            </button>
          </div>
        </form>

        <p className="sr-only" role="status">
          {copyStatus === "copied" ? "已复制提示词" : result ? "已生成提示词，可编辑和复制。" : ""}
        </p>
        {result && (
          <section aria-labelledby="prompt-result-title" className="mt-9 border-t border-[#d5dcd8] pt-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 id="prompt-result-title" className="text-lg font-bold">生成结果</h2>
              <button type="button" className={subtleButton} onClick={copyResult} disabled={!result.prompt.trim()}>
                {copyStatus === "copied" ? "已复制" : "复制"}
              </button>
            </div>
            {stale && <p className="mb-3 text-sm text-[#77571d]">需求已修改，点击「生成提示词」更新结果。</p>}
            {copyStatus === "failed" && <p role="alert" className="mb-3 text-sm text-[#a02e26]">无法访问剪贴板，请选中文字手动复制。</p>}
            <textarea
              aria-label="编辑生成的提示词"
              className={`${fieldClass} block min-h-48 max-h-[34rem] resize-y [field-sizing:content]`}
              rows={9}
              value={result.prompt}
              onChange={(event) => {
                setResult({ ...result, prompt: event.target.value });
                setCopyStatus("idle");
              }}
            />
            <p className="mt-3 text-sm leading-6 text-[#51605a]"><strong>补充了什么</strong> · {result.summary}</p>

            <details className="mt-5 border-t border-[#d5dcd8] pt-3">
              <summary className="cursor-pointer py-2 text-sm font-semibold text-[#075b4b]">补充背景或限制</summary>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-semibold">
                  背景
                  <textarea value={details.background} rows={2} className={`${fieldClass} mt-2 block`}
                    onChange={(event) => setDetails({ ...details, background: event.target.value })} />
                </label>
                <label className="block text-sm font-semibold">
                  限制
                  <textarea value={details.constraints} rows={2} className={`${fieldClass} mt-2 block`}
                    onChange={(event) => setDetails({ ...details, constraints: event.target.value })} />
                </label>
              </div>
              <button type="submit" form="prompt-form" className={`${subtleButton} mt-3`}>更新结果</button>
            </details>

            <nav aria-label="相关页面" className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#51605a]">
              <Link className="underline-offset-4 hover:underline" href="/tools">工具箱</Link>
              <Link className="underline-offset-4 hover:underline" href="/case-study">设计说明与案例</Link>
            </nav>
          </section>
        )}
      </div>
    </main>
  );
}
