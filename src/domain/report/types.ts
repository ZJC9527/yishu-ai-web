import type { Divination } from "@/domain/liuyao/types";

export type ToolId = "liuyao" | "meihua" | "bazi" | "ziwei" | "qimen" | "tarot";

export type HistoryRecord = {
  id: string;
  toolId: ToolId;
  title: string;
  summary: string;
  createdAt: string;
  divination?: Divination;
};
