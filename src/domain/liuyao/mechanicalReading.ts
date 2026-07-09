import type { Divination } from "./types";

const HEXAGRAM_MEANINGS: Record<string, string> = {
  "111111": "六龙御天，刚健不息，宜主动进取。",
  "000000": "厚德载物，顺势而为，以柔克刚。",
  "010001": "初创艰难，如新芽破土，宜稳扎稳打。",
  "100010": "蒙昧初开，宜虚心求教，不宜妄动。",
  "010111": "时机未至，耐心等待，暗中准备。",
  "111010": "争讼口舌，宜化解对立，避免激化。",
  "000010": "以众行师，重在组织纪律，不宜独断。",
  "010000": "亲附依附，广结善缘，顺势借力。",
  "110111": "小有积蓄，宜见好就收，不宜冒进。",
  "111011": "履险如夷，小心谨慎，按规矩行事。",
  "000111": "天地交泰，顺畅通达，宜把握时机。",
  "111000": "天地不交，退守内省，静待转机。",
  "111101": "志同道合，协作共赢，善用共同目标。",
  "101111": "丰盛盈满，宜分享与回馈，保持自省。",
  "000100": "居高位而谦逊，长久之道，切勿自满。",
  "001000": "欢欣鼓舞，顺势起行，但需准备周全。",
  "011001": "顺时而动，随机应变，不宜固守成规。",
  "100110": "积弊需整，拨乱反正，从根源下手。",
  "000011": "居高临下，看清全局再做判断。",
  "110000": "观察审视，多方了解后再做决定。",
  "101001": "受阻障碍，宜果断切割，扫清阻力。",
  "100101": "外饰内实，重形式也重本质，不宜浮夸。",
  "100000": "根基动摇，退守待机，做好最坏打算。",
  "000001": "一阳来复，转机将至，重整旗鼓再出发。",
  "111001": "不期而至，随机应变，切勿过度反应。",
  "100111": "积蓄实力，养精蓄锐，厚积薄发。",
  "100001": "自养自足，宜修身养性，夯实内在。",
  "011110": "过犹不及，调整分寸，避免极端。",
  "010010": "险中有险，正视困难，不退则进。",
  "101101": "光明相依，看清本质后再行动。",
  "011100": "感通相应，真诚相待，重情感联结。",
  "001110": "恒久之道，坚持原则，不宜左右摇摆。",
  "111100": "退避以待，保存实力，避其锋芒。",
  "001111": "强盛壮大，宜守正不躁，不可逞强。",
  "101000": "向阳而进，善用光明，展现才华。",
  "000101": "光明入地，暗中坚持，韬光养晦。",
  "110101": "家人有序，处理好内部关系再向外。",
  "101011": "分歧对立，求同存异，先找共识点。",
  "010100": "艰难险阻，一步一重天，咬牙坚持。",
  "001010": "困解危散，转危为安，宜果断行动。",
  "100011": "有减有增，舍小取大，适可而止。",
  "110001": "损上益下，共享共赢，利他即利己。",
  "011111": "决断之时，当断即断，拖则生乱。",
  "111110": "不期而遇，抓住偶发机会，灵活应对。",
  "011000": "聚众成事，借助群体力量，不宜孤行。",
  "000110": "循序渐进，积累之功，切勿急躁。",
  "011010": "困顿之中，守住底线，困境也能磨人。",
  "010110": "养而不穷，打好基础，源头活水。",
  "011101": "变革之时，旧制打破，新局待开。",
  "101110": "鼎新革故，重建秩序，从核心着手。",
  "001001": "雷厉风行，迅速响应，但需避免莽撞。",
  "100100": "山止于此，适可而止，该收手时收手。",
  "110100": "渐进推进，不急于一时，稳中求进。",
  "001011": "归属安顿，找到自己的位置再发力。",
  "001101": "丰盛盈满，但盛极易衰，居安思危。",
  "101100": "旅居在外，保持灵活，随遇而安。",
  "110110": "柔顺顺从，顺势而为，不宜硬碰硬。",
  "011011": "和悦交流，用好沟通和表达的力量。",
  "110010": "涣散分离，宜凝聚人心，重建纽带。",
  "010011": "节制有度，适可而止，勿过度放纵。",
  "110011": "诚信居中，坦率待人，真心换真心。",
  "001100": "稍有过分，小错可调整，不必过度担忧。",
  "010101": "事成圆满，但水能载舟亦能覆舟，保持警觉。",
  "101010": "事未完成，继续努力，功亏一篑最可惜。",
};

const MOVING_LINE_INSIGHTS: Record<number, string> = {
  0: "本卦无动爻，说明当下局面稳定，变化不来自外部，而在于你自己的认知和选择。",
  1: "仅一爻动，变化集中明确，问题的关键就在这一处。",
  2: "两爻动，提示上下互动关系正在调整，关注两处变化的关联。",
  3: "三爻动，变动较大，预示阶段性转折，需要通盘评估。",
  4: "四爻动，变化广泛，建议抓大放小，集中精力处理核心。",
  5: "五爻动，处于剧烈变化期，唯一不动那一爻或许就是当下的锚点。",
  6: "六爻全动，大破大立，建议回归问题本身，从根本上重新审视。",
};

const SUGGESTIONS: Record<string, string[]> = {
  career: ["做一个小范围的调研或试探，不要直接All-in。", "找人聊聊，听听有经验者的真实看法。", "给自己一个月观察窗口，用事实验证判断。"],
  love: ["先不急于表白或摊牌，用日常互动感知对方的真实态度。", "想一想：你是需要这个人，还是需要一种确认？", "关注对方三个月内的变化趋势，不要用一次行为下结论。"],
  money: ["先做最小可行尝试，用数据说话。", "财务决定中，留足安全边际，不出手的钱也是智慧。", "把压力拆成三步可量化的小目标，逐一推进。"],
  decision: ["画一张两栏纸：左边是选择A的收益与代价，右边是选择B的。", "问自己：如果是别人身处此境，你会怎么劝他？", "给自己三天冷静期再做决定，不要被情绪驱动。"],
  relationship: ["找一个中立的中间人听听他的视角。", "底线和弹性同样重要，明确你能容忍和不能容忍的。", "关系里最怕的不是冲突，而是沉默。尝试一次有节奏的沟通。"],
  other: ["把问题写下来，写的过程就是厘清思路的过程。", "找信任的人聊聊，旁观者往往看得更清。", "给自己设定一个时间期限，在此之前只观察不动。"],
};

export function generateMechanicalReading(divination: Divination): string {
  const { originalHexagram, changedHexagram, movingLines, question, category, lines } = divination;

  const originalMeaning = HEXAGRAM_MEANINGS[originalHexagram.key] ?? originalHexagram.meaning;
  const changedMeaning = HEXAGRAM_MEANINGS[changedHexagram.key] ?? changedHexagram.meaning;

  const movingCount = movingLines.length;
  const movingPositions = movingLines.length ? movingLines.join("、") : "无";
  const hasChange = originalHexagram.key !== changedHexagram.key;
  const movingInsight = MOVING_LINE_INSIGHTS[movingCount] ?? MOVING_LINE_INSIGHTS[0];

  const categoryLabel = divination.customCategory || category;
  const suggestions = SUGGESTIONS[category] ?? SUGGESTIONS.other;
  const pick = (s: string[], i: number) => s[i % s.length];

  const hasYang = lines.some((l) => l.value === "yang" && l.moving);

  const coreLine = hasChange
    ? `本卦《${originalHexagram.name}》，指向"${originalMeaning}"；变至《${changedHexagram.name}》——"${changedMeaning}"。${movingInsight}`
    : `本卦《${originalHexagram.name}》，指向"${originalMeaning}"。${movingInsight}`;

  return `## 核心结论
${coreLine}

## 当前处境
${question ? `你问的是"${question}"。` : "你是心中默念而问。"}本卦${originalHexagram.upper}上${originalHexagram.lower}下，${originalHexagram.meaning}${hasChange ? `变化正在发生，${movingCount > 2 ? "并非小事，建议认真对待。" : "专注这一处变动即能看清走向。"}` : "当前局面相对静态，更多是你内心的判断和选择。"}

## 变化趋势
动爻：${movingPositions}（共 ${movingCount} 爻动）。${hasChange ? `从本卦到变卦，${originalHexagram.lower}变${changedHexagram.lower}或${originalHexagram.upper}变${changedHexagram.upper}，说明变化从${movingCount <= 3 ? "下方（内因/基层）" : "上下（内外环境）"}` : ''}。${movingCount === 6 ? "遍及全局，建议暂停脚步重新审视。" : "每一次变动都有它的意义，不必急于下结论。"}

## 建议行动
- ${pick(suggestions, 0)}
- ${pick(suggestions, 1)}
- ${pick(suggestions, 2)}${hasYang ? "\n- 动爻中有阳爻，说明主动出击是可选策略，但要选对时机和切入点。" : ""}

## 风险提醒
卦象只是提供一个观察角度：${hasChange ? "变化意味着不确定性，既可能向好也可能向坏，保持警觉和弹性。" : "不变不代表安全，固化有时比变化更危险。"}涉及${categoryLabel || "实际问题"}时，请结合现实信息做最终判断，不要只用一次起卦代替日常思考。

## 一句话总结
${question ? `关于"${question}"这件事——` : ''}${hasChange ? `《${changedHexagram.name}》在提醒你：` + changedMeaning : `《${originalHexagram.name}》告诉你：` + originalMeaning}`;
}
