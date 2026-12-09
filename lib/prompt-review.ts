const reviewFields = [
  {
    key: "task",
    label: "任务目标",
    question: "希望 AI 具体完成什么？",
    clue: /写|生成|总结|提取|整理|改写|翻译|分析|设计|制定|检查|比较|回答|提炼|润色|转换|列出|起草|归纳|说明|推荐|计算|识别|create|write|summari[sz]e|translate|compare|review|analy[sz]e/i,
  },
  {
    key: "context",
    label: "背景与对象",
    question: "给谁使用？有哪些背景或素材？",
    clue: /同事|客户|读者|受众|新手|学生|员工|面试官|背景\s*[:：]\s*\S|素材\s*[:：]\s*\S|面向\S|用于\S|以下资料|根据下[面列方]|用户反馈|\b(?:audience|context|background)\s*:/i,
  },
  {
    key: "format",
    label: "输出格式",
    question: "要邮件正文、表格、清单，还是其他形式？",
    clue: /邮件|报告|表格|清单|列表|大纲|正文|标题|摘要|分点|Markdown|JSON|CSV|段落|bullet|format|table|email/i,
  },
  {
    key: "constraints",
    label: "限制与验收",
    question: "有哪些字数、语气、范围或验收要求？",
    clue: /不要|不得|不能|避免|必须|(?:只|仅)(?:需|能)?输出|不超过|以内|至少|至多|优先|语气|验收|限制\s*[:：]|\d+\s*字|\d+\s*words|\b(?:must|only|do not)\b/i,
  },
] as const;

type ReviewKey = (typeof reviewFields)[number]["key"];
export type ReviewAnswers = Partial<Record<ReviewKey, string>>;

export function diagnosePrompt(source: string) {
  return reviewFields.map(({ key, label, question, clue }) => ({
    key,
    label,
    question,
    included: clue.test(source),
  }));
}

export function revisePrompt(source: string, answers: ReviewAnswers) {
  const findings = diagnosePrompt(source);
  const additions = findings.flatMap(({ key, label, included }) => {
    const value = answers[key]?.trim();
    return !included && value ? [`- ${label}：${value}`] : [];
  });
  const unresolved = findings.filter(({ key, included }) => !included && !answers[key]?.trim());
  const sections = [
    `## 原始任务与要求\n${source.trim()}`,
    additions.length > 0 && `## 已确认的补充信息\n${additions.join("\n")}`,
    unresolved.length > 0 && `## 待确认的信息\n${unresolved.map(({ question }) => `- ${question}`).join("\n")}\n只追问会影响交付的缺项。`,
    "## 执行与核对\n按原始任务和已确认的信息交付，保留原有事实和限制。交付前核对是否完成所要求的任务，并遵循明确指定的格式与约束。",
  ];

  return {
    text: sections.filter(Boolean).join("\n\n"),
    filled: additions.length,
    unresolved: unresolved.length,
    answers: { ...answers },
  };
}
