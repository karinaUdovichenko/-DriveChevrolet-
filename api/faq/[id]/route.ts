import { NextRequest, NextResponse } from "next/server";
import { readJson, writeJson } from "@/lib/fileDb";

type Faq = { id: string; question: string; answer: string; order?: number; published?: boolean };
const FILE = "faqs";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = (await req.json()) as Partial<Faq>;
  const list = await readJson<Faq[]>(FILE, []);
  const idx = list.findIndex((r) => r.id === id);
  if (idx === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const prev = list[idx];
  const next: Faq = {
    ...prev,
    ...(body.question !== undefined ? { question: String(body.question) } : {}),
    ...(body.answer !== undefined ? { answer: String(body.answer) } : {}),
    ...(body.order !== undefined ? { order: Number(body.order) } : {}),
    ...(body.published !== undefined ? { published: Boolean(body.published) } : {}),
  } as Faq;
  list[idx] = next;
  await writeJson(FILE, list);
  return NextResponse.json(next);
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const list = await readJson<Faq[]>(FILE, []);
  const next = list.filter((r) => r.id !== id);
  if (next.length === list.length) return NextResponse.json({ error: "Not found" }, { status: 404 });
  await writeJson(FILE, next);
  return NextResponse.json({ ok: true });
}


