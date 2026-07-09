import type { CoinSide, CoinThrow, Hexagram, Line, LineKind } from "./types";

const TRIGRAMS: Record<string, string> = {
  "111": "乾",
  "011": "兑",
  "101": "离",
  "001": "震",
  "110": "巽",
  "010": "坎",
  "100": "艮",
  "000": "坤",
};

const HEXAGRAM_NAMES: Record<string, string> = {
  "111111": "乾为天",
  "000000": "坤为地",
  "010001": "水雷屯",
  "100010": "山水蒙",
  "010111": "水天需",
  "111010": "天水讼",
  "000010": "地水师",
  "010000": "水地比",
  "110111": "风天小畜",
  "111011": "天泽履",
  "000111": "地天泰",
  "111000": "天地否",
  "111101": "天火同人",
  "101111": "火天大有",
  "000100": "地山谦",
  "001000": "雷地豫",
  "011001": "泽雷随",
  "100110": "山风蛊",
  "000011": "地泽临",
  "110000": "风地观",
  "101001": "火雷噬嗑",
  "100101": "山火贲",
  "100000": "山地剥",
  "000001": "地雷复",
  "111001": "天雷无妄",
  "100111": "山天大畜",
  "100001": "山雷颐",
  "011110": "泽风大过",
  "010010": "坎为水",
  "101101": "离为火",
  "011100": "泽山咸",
  "001110": "雷风恒",
  "111100": "天山遁",
  "001111": "雷天大壮",
  "101000": "火地晋",
  "000101": "地火明夷",
  "110101": "风火家人",
  "101011": "火泽睽",
  "010100": "水山蹇",
  "001010": "雷水解",
  "100011": "山泽损",
  "110001": "风雷益",
  "011111": "泽天夬",
  "111110": "天风姤",
  "011000": "泽地萃",
  "000110": "地风升",
  "011010": "泽水困",
  "010110": "水风井",
  "011101": "泽火革",
  "101110": "火风鼎",
  "001001": "震为雷",
  "100100": "艮为山",
  "110100": "风山渐",
  "001011": "雷泽归妹",
  "001101": "雷火丰",
  "101100": "火山旅",
  "110110": "巽为风",
  "011011": "兑为泽",
  "110010": "风水涣",
  "010011": "水泽节",
  "110011": "风泽中孚",
  "001100": "雷山小过",
  "010101": "水火既济",
  "101010": "火水未济",
};

const TRIGRAM_MEANINGS: Record<string, string> = {
  乾: "刚健主动，重在决断与承担。",
  坤: "包容承载，重在顺势与积累。",
  震: "启动变化，重在行动与突破。",
  巽: "渐进渗透，重在沟通与调整。",
  坎: "险中求通，重在识别风险。",
  离: "明辨依附，重在看清事实。",
  艮: "止而后定，重在边界与节制。",
  兑: "交流悦纳，重在关系与表达。",
};

export function tossCoins(): CoinThrow {
  const coins = Array.from({ length: 3 }, () => (Math.random() > 0.5 ? "heads" : "tails")) as CoinSide[];
  const total = normalizeCoinTotal(coins.reduce((sum, coin) => sum + (coin === "heads" ? 3 : 2), 0));

  return {
    coins,
    total,
    kind: totalToLineKind(total),
  };
}

export function throwToLine(coinThrow: CoinThrow, position: number): Line {
  const value = coinThrow.total === 7 || coinThrow.total === 9 ? "yang" : "yin";

  return {
    position,
    value,
    moving: coinThrow.total === 6 || coinThrow.total === 9,
    kind: coinThrow.kind,
  };
}

export function getChangedLines(lines: Line[]): Line[] {
  return lines.map((line) => ({
    ...line,
    value: line.moving ? (line.value === "yang" ? "yin" : "yang") : line.value,
    moving: false,
  }));
}

export function getMovingLines(lines: Line[]): number[] {
  return lines.filter((line) => line.moving).map((line) => line.position);
}

export function resolveHexagram(lines: Line[]): Hexagram {
  const key = lines.map((line) => (line.value === "yang" ? "1" : "0")).join("");
  const lowerKey = key.slice(0, 3);
  const upperKey = key.slice(3, 6);
  const lower = TRIGRAMS[lowerKey];
  const upper = TRIGRAMS[upperKey];
  const name = HEXAGRAM_NAMES[key] ?? `${upper}${lower}未命名卦`;

  return {
    key,
    name,
    upper,
    lower,
    meaning: `${upper}上${lower}下。${TRIGRAM_MEANINGS[upper]}${TRIGRAM_MEANINGS[lower]}`,
  };
}

export function lineKindLabel(kind: LineKind): string {
  const labels: Record<LineKind, string> = {
    "old-yin": "老阴",
    "young-yang": "少阳",
    "young-yin": "少阴",
    "old-yang": "老阳",
  };

  return labels[kind];
}

export function lineText(line: Line): string {
  return line.value === "yang" ? "━━━━━━" : "━━  ━━";
}

function normalizeCoinTotal(total: number): 6 | 7 | 8 | 9 {
  if (total === 6 || total === 7 || total === 8 || total === 9) return total;
  throw new Error("Invalid coin total");
}

function totalToLineKind(total: 6 | 7 | 8 | 9): LineKind {
  if (total === 6) return "old-yin";
  if (total === 7) return "young-yang";
  if (total === 8) return "young-yin";
  return "old-yang";
}
