import type { QuestionCategory } from "@/domain/liuyao/types";
import { Button } from "@/components/ui/Button";

const categories: Array<{ value: QuestionCategory; label: string }> = [
  { value: "career", label: "事业" },
  { value: "love", label: "感情" },
  { value: "money", label: "财务" },
  { value: "decision", label: "抉择" },
  { value: "relationship", label: "人际" },
  { value: "other", label: "其他" },
];

export function QuestionForm({
  question,
  category,
  isBusy,
  nextIndex,
  onQuestionChange,
  onCategoryChange,
  onToss,
  onReset,
}: {
  question: string;
  category: QuestionCategory;
  isBusy: boolean;
  nextIndex: number;
  onQuestionChange: (value: string) => void;
  onCategoryChange: (value: QuestionCategory) => void;
  onToss: () => void;
  onReset: () => void;
}) {
  return (
    <section className="liuyao-card">
      <div className="tool-section-head">
        <div>
          <p className="kicker">STEP 01</p>
          <h2>写下你的问题</h2>
          <p>问题越具体，解读越有参考价值。</p>
        </div>
        <Button variant="ghost" onClick={onReset}>重新开始</Button>
      </div>
      <textarea
        value={question}
        onChange={(event) => onQuestionChange(event.target.value)}
        placeholder="例如：我接下来三个月适合换工作吗？"
        className="question-input"
      />
      <div className="question-actions">
        <select value={category} onChange={(event) => onCategoryChange(event.target.value as QuestionCategory)}>
          {categories.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
        </select>
        <Button onClick={onToss} disabled={isBusy || nextIndex > 6}>{isBusy ? "铜钱翻转中..." : nextIndex > 6 ? "已成卦" : `摇第 ${nextIndex} 次铜钱`}</Button>
      </div>
    </section>
  );
}
