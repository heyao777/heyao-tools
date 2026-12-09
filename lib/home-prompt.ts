import { rewritePromptWorkflow } from "./prompt-rewriter";

export type PromptDetails = {
  background: string;
  constraints: string;
};

export function generateHomePrompt(input: string, details?: PromptDetails) {
  const original = input.trim();
  const request = original.split(/[\r\n：:]/, 1)[0];
  const extra = [
    details?.background.trim() && `补充背景：${details.background.trim()}`,
    details?.constraints.trim() && `补充限制：${details.constraints.trim()}`,
  ].filter(Boolean).join("\n");
  const source = extra ? `${original}\n\n${extra}` : original;

  if (/(会议|会谈|讨论)(纪要|记录|笔记)/.test(request) && /(行动|待办|任务|跟进)/.test(request)) {
    return {
      prompt: `## 任务
根据下方的原始需求和会议内容，整理一份会后行动清单。每项行动单独列出。

## 输出格式
如果用户没有指定格式，用 Markdown 表格输出，列为「事项｜负责人｜截止时间」。

## 验收标准
- 保留纪要中明确提到的每项待办，即使负责人或截止时间缺失。
- 未明确的负责人或截止时间标为「待确认」。保留原文中的相对时间，不推测日期。
- 不添加纪要中没有提到的任务、人员或承诺。

## 原始需求与资料
${source}`,
      summary: "明确了行动清单的字段，并给出了缺失负责人和截止时间的处理规则。",
    };
  }

  const workflow = rewritePromptWorkflow(source, "通用增强");
  const key = workflow.recommendedKey === "template" ? "advanced" : workflow.recommendedKey;

  return {
    prompt: workflow.result[key].replace(/^\*\*优化后提示词\*\*\s+/, ""),
    summary: key === "basic"
      ? "整理了任务目标和输出格式，并补充了信息不足时的处理方式。"
      : "补充了角色、任务步骤和输出约束，方便直接交给 AI 执行。",
  };
}
