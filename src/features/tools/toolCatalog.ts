import type { ToolId } from "@/domain/report/types";

export type ToolStatus = "available" | "mock" | "soon";

export type ToolConfig = {
  id: ToolId;
  name: string;
  shortName: string;
  description: string;
  bestFor: string;
  example: string;
  status: ToolStatus;
  href: string;
  accent: string;
};

export const tools: ToolConfig[] = [
  {
    id: "liuyao",
    name: "六爻占问",
    shortName: "六爻",
    description: "适合具体事情、选择、感情走向和短中期决策。",
    bestFor: "具体问题 / 选择判断",
    example: "我接下来三个月适合换工作吗？",
    status: "available",
    href: "/tools/liuyao",
    accent: "乾",
  },
  {
    id: "meihua",
    name: "梅花易数",
    shortName: "梅花",
    description: "适合快速起卦和灵感式判断，后续接入数字/时间起卦。",
    bestFor: "快速判断 / 灵感捕捉",
    example: "今天这个合作要不要继续聊？",
    status: "mock",
    href: "/tools/meihua",
    accent: "梅",
  },
  {
    id: "bazi",
    name: "八字命书",
    shortName: "八字",
    description: "适合长期性格、人生阶段、职业倾向和关系结构分析。",
    bestFor: "长期趋势 / 性格结构",
    example: "我更适合稳定工作还是自由职业？",
    status: "mock",
    href: "/tools/bazi",
    accent: "命",
  },
  {
    id: "ziwei",
    name: "紫微斗数",
    shortName: "紫微",
    description: "适合人生结构、宫位关系和阶段性主题分析。",
    bestFor: "人生结构 / 阶段主题",
    example: "我今年事业重心应该放在哪里？",
    status: "mock",
    href: "/tools/ziwei",
    accent: "紫",
  },
  {
    id: "qimen",
    name: "奇门遁甲",
    shortName: "奇门",
    description: "适合时机、策略、方向和行动方案推演。",
    bestFor: "时机策略 / 行动方案",
    example: "这个项目下周推进是否合适？",
    status: "mock",
    href: "/tools/qimen",
    accent: "局",
  },
  {
    id: "tarot",
    name: "塔罗占问",
    shortName: "塔罗",
    description: "适合关系、情绪、自我觉察和低门槛占问体验。",
    bestFor: "情绪关系 / 自我觉察",
    example: "我和 TA 现在的关系状态是什么？",
    status: "mock",
    href: "/tools/tarot",
    accent: "牌",
  },
];

export function getTool(id: string) {
  return tools.find((tool) => tool.id === id);
}
