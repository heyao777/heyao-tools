"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { ToolboxMenu } from "@/components/ToolboxMenu";
import { meetingRequest } from "@/data/prompt-case";
import { generateHomePrompt } from "@/lib/home-prompt";

const fieldClass = "w-full rounded-lg border border-[#c6ceca] bg-white px-4 py-3 text-base leading-7 text-[#17221e] placeholder:text-[#65716b] focus-visible:border-[#075b4b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075b4b]";
const subtleButton = "inline-flex min-h-11 min-w-20 items-center justify-center rounded-lg border border-[#c6ceca] bg-white px-4 text-sm font-semibold text-[#075b4b] hover:bg-[#edf5f0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075b4b] disabled:opacity-50";

export default function Home() {
  const promptInput = useRef<HTMLTextAreaElement>(null);
  const [input, setInput] = useState("");
  const [result, setResult] = useState<{
    prompt: string;
    summary: string;
    input: string;
  } | null>(null);
  const [error, setError] = useState("");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const stale = result && result.input !== input.trim();

  function generate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!input.trim()) {
      setError("请先输入你的需求。");
      promptInput.current?.focus();
      return;
    }
    setResult({ ...generateHomePrompt(input), input: input.trim() });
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
    <main className="min-h-svh bg-[#f8f9f8] px-5 pb-16 pt-12 text-[#17221e] sm:px-8 sm:pt-20 lg:pt-28">
      <div className="mx-auto w-full max-w-[42rem]">
        <h1 className="flex items-center justify-center gap-3 text-center text-2xl font-bold sm:text-[2rem]">
          <Image src="/heyao-mark.svg" width={42} height={42} alt="" className="shrink-0" />
          <span>河妖 HeYao Tools</span>
        </h1>
        <p className="mt-3 text-center text-base leading-7 text-[#51605a]">从一句需求起草一条可直接使用的 AI 提示词。</p>

        <form className="mt-7 sm:mt-9" onSubmit={generate}>
          <label className="mb-2 block text-sm font-semibold" htmlFor="prompt-input">你希望 AI 帮你做什么？</label>
          <textarea
            ref={promptInput}
            id="prompt-input"
            rows={5}
            className={`${fieldClass} block min-h-36 resize-y`}
            placeholder="例如：把这段会议纪要整理成行动清单。"
            value={input}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "prompt-error" : undefined}
            onChange={(event) => {
              setInput(event.target.value);
              setError("");
            }}
          />
          {error && <p id="prompt-error" role="alert" className="mt-2 text-sm text-[#a02e26]">{error}</p>}
          <div className="mt-4 flex flex-col gap-2 sm:mt-5 sm:flex-row-reverse sm:justify-between">
            <button type="submit" className="min-h-12 w-full rounded-lg bg-[#075b4b] px-6 text-base font-semibold text-white hover:bg-[#064c40] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075b4b] sm:w-auto sm:min-w-40">
              生成提示词
            </button>
            <ToolboxMenu />
          </div>
        </form>

        {!input.trim() && !result && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-x-5 gap-y-3 rounded-lg border border-[#d5dcd8] bg-[#eef4f1] px-4 py-3">
            <div className="min-w-0">
              <p className="text-sm font-semibold">试一个示例 · 整理会议纪要</p>
              <p className="mt-1 text-sm leading-6 text-[#51605a]">小林周五前发新版报价单，发布说明的负责人待定。</p>
            </div>
            <button
              type="button"
              className={subtleButton}
              onClick={() => {
                setInput(meetingRequest);
                setError("");
                promptInput.current?.focus();
              }}
            >
              填入示例
            </button>
          </div>
        )}

        <p className="sr-only" role="status">
          {copyStatus === "copied" ? "已复制提示词" : result ? "已生成提示词，可编辑和复制。" : ""}
        </p>
        {result && (
          <section aria-labelledby="prompt-result-title" className="mt-9 border-t border-[#d5dcd8] pt-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 id="prompt-result-title" className="text-lg font-bold">提示词草稿</h2>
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

            <nav aria-label="相关页面" className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#51605a]">
              <Link className="underline-offset-4 hover:underline" href="/tools/prompt-rewriter">进入提示词诊断改写</Link>
              <Link className="underline-offset-4 hover:underline" href="/case-study">设计说明与案例</Link>
            </nav>
          </section>
        )}
      </div>
    </main>
  );
}
