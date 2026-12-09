"use client";

import { useRef, useState, type FormEvent } from "react";
import { CopyButton } from "@/components/CopyButton";
import { ToolWorkbench, workbenchAction, workbenchField, workbenchTextAction } from "@/components/ToolWorkbench";
import { rewriteExample } from "@/data/prompt-case";
import { diagnosePrompt, revisePrompt, type ReviewAnswers } from "@/lib/prompt-review";

export default function PromptRewriterPage() {
  const field = useRef<HTMLTextAreaElement>(null);
  const [input, setInput] = useState("");
  const [review, setReview] = useState<{ source: string; findings: ReturnType<typeof diagnosePrompt> } | null>(null);
  const [answers, setAnswers] = useState<ReviewAnswers>({});
  const [revision, setRevision] = useState<ReturnType<typeof revisePrompt> | null>(null);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const missing = review?.findings.filter((item) => !item.included) ?? [];
  const stale = review !== null && input.trim() !== review.source;
  const revisionStale = revision && missing.some(({ key }) => (answers[key] ?? "").trim() !== (revision.answers[key] ?? "").trim());

  function runDiagnosis(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const source = input.trim();
    if (!source) {
      setError("请先粘贴已有提示词。");
      field.current?.focus();
      return;
    }

    setReview({ source, findings: diagnosePrompt(source) });
    setAnswers({});
    setRevision(null);
    setOutput("");
    setError("");
  }

  function runRevision() {
    if (!review || stale) return;
    const next = revisePrompt(review.source, answers);
    setRevision(next);
    setOutput(next.text);
  }

  return (
    <ToolWorkbench
      detailsLabel="对照本次诊断的原文"
      input={
        <form onSubmit={runDiagnosis}>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="rewrite-input" className="text-lg font-bold">已有提示词</label>
            <button type="button" className={workbenchTextAction} onClick={() => {
              setInput(rewriteExample);
              setError("");
              field.current?.focus();
            }}>
              填入示例
            </button>
          </div>
          <textarea
            ref={field}
            id="rewrite-input"
            rows={7}
            className={`${workbenchField} block resize-y`}
            value={input}
            placeholder="粘贴一条你已经写好的提示词。"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "rewrite-error" : undefined}
            onChange={(event) => {
              setInput(event.target.value);
              setError("");
            }}
          />
          {error && <p id="rewrite-error" role="alert" className="mt-2 text-sm text-[#a02e26]">{error}</p>}
          <button type="submit" className={`${workbenchAction} mt-4 w-full sm:w-auto`}>诊断提示词</button>
        </form>
      }
      output={
        <>
          <h2 className="mb-3 flex min-h-11 items-center text-lg font-bold">诊断结果</h2>
          <p role="status" className="text-sm leading-6 text-[#51605a]">
            {review
              ? stale ? "原文已修改，请重新诊断。" : `本地规则检查 · ${missing.length} 项建议核对`
              : "等待诊断"}
          </p>
          {review && !stale && (
            <>
              <ul className="mt-4 divide-y divide-[#d5dcd8] border-y border-[#d5dcd8]">
                {review.findings.map((item) => (
                  <li key={item.key} className="py-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                      <span className="font-semibold">{item.label}</span>
                      <span className={item.included ? "text-[#075b4b]" : "text-[#77571d]"}>
                        {item.included ? "原文已提及" : "建议补充"}
                      </span>
                    </div>
                    {!item.included && (
                      <label className="mt-2 block text-sm leading-6 text-[#44534d]">
                        {item.question}
                        <input
                          aria-label={`补充${item.label}`}
                          className={`${workbenchField} mt-1 block`}
                          value={answers[item.key] ?? ""}
                          onChange={(event) => setAnswers({ ...answers, [item.key]: event.target.value })}
                          placeholder="选填"
                        />
                      </label>
                    )}
                  </li>
                ))}
              </ul>
              <button type="button" onClick={runRevision} className={`${workbenchAction} mt-4 w-full sm:w-auto`}>
                {revision ? "更新修订稿" : "生成修订稿"}
              </button>
              {revision && (
                <section className="mt-6 border-t border-[#d5dcd8] pt-4" aria-labelledby="revision-title">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <h3 id="revision-title" className="text-base font-bold">修订稿</h3>
                    <CopyButton text={output} />
                  </div>
                  <textarea
                    aria-label="编辑修订稿"
                    rows={8}
                    className={`${workbenchField} block min-h-48 max-h-[30rem] resize-y [field-sizing:content]`}
                    value={output}
                    onChange={(event) => setOutput(event.target.value)}
                  />
                  {output !== revision.text && (
                    <button type="button" className={workbenchTextAction} onClick={() => setOutput(revision.text)}>
                      恢复生成版本
                    </button>
                  )}
                  <p className="mt-2 text-sm leading-6 text-[#51605a]" role="status">
                    {revisionStale ? "补充信息已修改，可点击「更新修订稿」。" : `已保留原文，纳入 ${revision.filled} 项补充信息，${revision.unresolved} 项待确认。`}
                  </p>
                </section>
              )}
            </>
          )}
        </>
      }
      details={review && (
        <p className="whitespace-pre-wrap break-words text-base leading-7 text-[#44534d]">{review.source}</p>
      )}
    />
  );
}
