import { NextRequest, NextResponse } from "next/server";
import { readJson, writeJson } from "@/lib/fileDb";

type Faq = { id: string; question: string; answer: string; order?: number; published?: boolean };
const FILE = "faqs";

export async function GET() {
  const list = await readJson<Faq[]>(FILE, []);
  return NextResponse.json(list);
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as Partial<Faq>;
  if (!body.question || !body.answer) {
    return NextResponse.json({ error: "question, answer required" }, { status: 400 });
  }
  const list = await readJson<Faq[]>(FILE, []);
  const item: Faq = {
    id: crypto.randomUUID(),
    question: String(body.question),
    answer: String(body.answer),
    order: typeof body.order === "number" ? body.order : list.length + 1,
    published: body.published ?? true,
  };
  list.push(item);
  await writeJson(FILE, list);
  return NextResponse.json(item, { status: 201 });
}


