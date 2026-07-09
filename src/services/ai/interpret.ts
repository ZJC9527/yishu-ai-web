import type { Divination } from "@/domain/liuyao/types";
import { liuyaoMockReading } from "./mockReading";
import { buildLiuyaoPrompt } from "./prompts";

type ChatCompletionResponse = {
  choices?: Array<{ message?: { content?: string } }>;
};

export async function interpretLiuyao(divination: Divination) {
  const apiKey = process.env.AI_API_KEY;
  const baseUrl = process.env.AI_BASE_URL ?? "https://api.openai.com/v1";
  const model = process.env.AI_MODEL ?? "gpt-4o-mini";

  if (!apiKey) {
    return { reading: liuyaoMockReading(divination), mocked: true };
  }

  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.7,
      messages: [
        {
          role: "system",
          content:
            "你是一位克制、温和、不神棍的易学解读助手。你只基于用户提供的结构化结果做决策辅助式解读，不承诺准确、不制造恐吓、不替用户做最终决定。输出中文 Markdown。",
        },
        { role: "user", content: buildLiuyaoPrompt(divination) },
      ],
    }),
  });

  if (!response.ok) {
    return { reading: liuyaoMockReading(divination), mocked: true };
  }

  const data = (await response.json()) as ChatCompletionResponse;
  const reading = data.choices?.[0]?.message?.content?.trim();
  return { reading: reading || liuyaoMockReading(divination), mocked: !reading };
}
