import { NextResponse } from "next/server";
import type { Divination } from "@/domain/liuyao/types";
import { interpretLiuyao } from "@/services/ai/interpret";

export async function POST(request: Request) {
  const divination = (await request.json()) as Divination;

  const result = await interpretLiuyao(divination);
  return NextResponse.json(result);
}
