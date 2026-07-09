import type { Divination } from "@/domain/liuyao/types";
import { generateMechanicalReading } from "@/domain/liuyao/mechanicalReading";

export function liuyaoMockReading(divination: Divination): string {
  return generateMechanicalReading(divination);
}

export const placeholderMockReport = `## 参考摘要
这份报告目前是 V1 占位展示，用来验证平台的工具矩阵、报告样式和用户流程。

## 适合场景
当你希望获得一个新的观察角度时，可以先记录问题，再选择适合的工具进行分析。

## 后续计划
该工具会在后续版本接入对应排盘逻辑和 AI 解读能力。`;
