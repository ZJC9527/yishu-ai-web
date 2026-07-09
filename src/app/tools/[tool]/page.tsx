import { notFound, redirect } from "next/navigation";
import { PlaceholderToolPage } from "@/features/tools/PlaceholderToolPage";
import { getTool, tools } from "@/features/tools/toolCatalog";

export function generateStaticParams() {
  return tools.filter((tool) => tool.id !== "liuyao").map((tool) => ({ tool: tool.id }));
}

export default async function ToolPage({ params }: { params: Promise<{ tool: string }> }) {
  const { tool: id } = await params;

  if (id === "liuyao") redirect("/tools/liuyao");

  const tool = getTool(id);
  if (!tool) notFound();

  return <PlaceholderToolPage tool={tool} />;
}
