import type { Divination } from "@/domain/liuyao/types";

export function buildLiuyaoPrompt(divination: Divination): string {
  return `请为下面这次六爻起卦做通俗、克制、有共情感的解读。

用户问题：${divination.question || "（默念未写）"}
问题类型：${divination.customCategory || divination.category}

本卦：${divination.originalHexagram.name}
本卦结构：${divination.originalHexagram.upper}上${divination.originalHexagram.lower}下
本卦象意：${divination.originalHexagram.meaning}

变卦：${divination.changedHexagram.name}
变卦结构：${divination.changedHexagram.upper}上${divination.changedHexagram.lower}下
变卦象意：${divination.changedHexagram.meaning}

动爻：${divination.movingLines.length ? divination.movingLines.join("、") : "无"}
六爻结构（初爻到上爻）：${divination.lines
    .map((line) => `${line.position}:${line.value}${line.moving ? "动" : "静"}`)
    .join(" / ")}

请按以下结构输出：
## 核心结论
## 当前处境
## 变化趋势
## 建议行动
## 风险提醒
## 一句话总结

要求：
- 不要说“必然”“一定”“百分百”。
- 不要恐吓用户。
- 不要声称能预测命运。
- 必须结合用户问题，不要泛泛而谈。
- 每段控制在 2-4 句话。`;
}
