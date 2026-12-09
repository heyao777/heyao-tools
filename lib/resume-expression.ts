export const resumeScenarios = ["简历", "面试", "自我介绍"] as const;
export type ResumeScenario = typeof resumeScenarios[number];

export type ResumeExpressionInput = {
  targetRole: string;
  experience: string;
  scenario: ResumeScenario;
};

const resultCue = /阅读量|浏览量|转化率|完成率|满意度|复购率|节省|提升|降低|增长|减少|达成|上线|获奖|入选|成功交付/;
const quantity = /\d+(?:[,.，]\d+)*(?:\s*(?:%|％|万|千|百|小时|天|周|月|年|次|篇|人|条))?|[零一二两三四五六七八九十百千万]+(?:人|次|篇|小时|天|周|月|条)/g;

export function optimizeResumeExpression({ targetRole, experience, scenario }: ResumeExpressionInput) {
  const clauses = experience.split(/[。！？；;\r\n]+/).map((clause) =>
    clause.trim().replace(/^\s*[-*•]\s+/, "").replace(/^我(?:曾经|曾|主要|当时)?(?=负责|参与|协助|组织|完成|独立|主导)/, ""),
  ).filter(Boolean);
  const narrative = clauses.join("，");
  const evidence = clauses.filter((clause) => resultCue.test(clause));
  const numbers = [...new Set(evidence.flatMap((clause) => clause.match(quantity) ?? []))];
  const role = targetRole.trim();
  const roleIntro = role ? `我希望应聘${role}岗位。` : "";
  const actions = clauses.filter((clause) => !resultCue.test(clause));
  const actionText = actions.length ? actions.join("，") : "【补充你本人负责的任务和具体动作】";

  const versions: Record<ResumeScenario, string> = {
    简历: `${narrative}。`,
    面试: `当时的任务：${actionText}。\n\n我的做法：［补充一个你亲自执行的关键步骤］。\n\n项目结果：${evidence.length ? evidence.join("，") : "［补充真实的结果或反馈］"}。`,
    自我介绍: `${roleIntro}我想介绍一段经历：${narrative}。`,
  };

  return {
    text: versions[scenario],
    numbers,
    suggestions: [
      role ? `针对${role}岗位，优先保留和职位要求相关的动作与产出。` : "补充目标岗位，便于判断哪些经历细节值得突出。",
      "明确哪些工作由你负责，哪些是团队共同完成。",
      evidence.length ? "核对原文中的结果口径和时间范围。" : "有真实数据时，可以补充成果的规模、周期或反馈。",
    ],
  };
}
