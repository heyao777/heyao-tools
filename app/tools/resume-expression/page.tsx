"use client";

import { useRef, useState, type FormEvent } from "react";
import { CopyButton } from "@/components/CopyButton";
import { ToolWorkbench, workbenchAction, workbenchField, workbenchTextAction } from "@/components/ToolWorkbench";
import { optimizeResumeExpression, resumeScenarios, type ResumeExpressionInput, type ResumeScenario } from "@/lib/resume-expression";

const initial: ResumeExpressionInput = { targetRole: "", scenario: "简历", experience: "" };
const example: ResumeExpressionInput = {
  targetRole: "内容运营",
  scenario: "简历",
  experience: "负责社团公众号的选题、写作和排版。\n活动推文阅读量约 2,000。",
};

export default function ResumeExpressionPage() {
  const experience = useRef<HTMLTextAreaElement>(null);
  const [input, setInput] = useState(initial);
  const [result, setResult] = useState<{
    source: ResumeExpressionInput;
    value: ReturnType<typeof optimizeResumeExpression>;
  } | null>(null);
  const [error, setError] = useState("");

  function generate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!input.experience.trim() || !/[\p{L}\p{N}]/u.test(input.experience)) {
      setError("请先填写一段真实经历。");
      experience.current?.focus();
      return;
    }
    setResult({ source: input, value: optimizeResumeExpression(input) });
    setError("");
  }

  return (
    <ToolWorkbench
      detailsLabel="查看表达建议"
      input={
        <form onSubmit={generate}>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="resume-experience" className="text-lg font-bold">经历素材</label>
            <button type="button" className={workbenchTextAction} onClick={() => {
              setInput(example);
              setError("");
              experience.current?.focus();
            }}>
              填入示例
            </button>
          </div>
          <div className="mb-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)]">
            <label className="grid gap-1.5 text-sm font-semibold">
              目标岗位
              <input
                className={workbenchField}
                value={input.targetRole}
                placeholder="例如：内容运营"
                onChange={(event) => setInput({ ...input, targetRole: event.target.value })}
              />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold">
              输出场景
              <span className="relative">
                <select
                  className={`${workbenchField} appearance-none pr-8`}
                  value={input.scenario}
                  onChange={(event) => setInput({ ...input, scenario: event.target.value as ResumeScenario })}
                >
                  {resumeScenarios.map((scene) => <option key={scene}>{scene}</option>)}
                </select>
                <span aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 size-2 -translate-y-2/3 rotate-45 border-b-2 border-r-2 border-[#44534d]" />
              </span>
            </label>
          </div>
          <textarea
            ref={experience}
            id="resume-experience"
            rows={5}
            className={`${workbenchField} block resize-y`}
            value={input.experience}
            placeholder="写下你做了什么，以及取得的真实结果。"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "resume-error" : undefined}
            onChange={(event) => {
              setInput({ ...input, experience: event.target.value });
              setError("");
            }}
          />
          {error && <p id="resume-error" role="alert" className="mt-2 text-sm text-[#a02e26]">{error}</p>}
          <button type="submit" className={`${workbenchAction} mt-4 w-full sm:w-auto`}>优化表达</button>
        </form>
      }
      output={
        <>
          <div className="mb-3 flex min-h-11 flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold">{result ? `${result.source.scenario}表达` : "表达结果"}</h2>
            {result && <CopyButton text={result.value.text} />}
          </div>
          {result ? (
            <>
              <p className="whitespace-pre-wrap break-words text-base leading-8">{result.value.text}</p>
              {result.value.numbers.length > 0 && (
                <p className="mt-4 break-words text-sm text-[#51605a]">原文数据 · {result.value.numbers.join("、")}</p>
              )}
              {(input.experience !== result.source.experience || input.targetRole !== result.source.targetRole || input.scenario !== result.source.scenario) && (
                <p className="mt-3 text-sm text-[#77571d]">素材或场景已修改，重新优化后可更新结果。</p>
              )}
            </>
          ) : <p className="py-2 text-base text-[#51605a]">等待整理经历</p>}
        </>
      }
      details={result && (
        <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-[#44534d]">
          {result.value.suggestions.map((suggestion) => <li key={suggestion}>{suggestion}</li>)}
        </ul>
      )}
    />
  );
}
