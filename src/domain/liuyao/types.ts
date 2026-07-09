export type QuestionCategory = "career" | "love" | "money" | "decision" | "relationship" | "other";

export type CoinSide = "heads" | "tails";

export type LineKind = "old-yin" | "young-yang" | "young-yin" | "old-yang";

export type CoinThrow = {
  coins: CoinSide[];
  total: 6 | 7 | 8 | 9;
  kind: LineKind;
};

export type Line = {
  position: number;
  value: "yin" | "yang";
  moving: boolean;
  kind: LineKind;
};

export type Hexagram = {
  key: string;
  name: string;
  upper: string;
  lower: string;
  meaning: string;
};

export type Divination = {
  id: string;
  question: string;
  category: QuestionCategory;
  customCategory?: string;
  throws: CoinThrow[];
  lines: Line[];
  changedLines: Line[];
  originalHexagram: Hexagram;
  changedHexagram: Hexagram;
  movingLines: number[];
  aiReading?: string;
  createdAt: string;
};
