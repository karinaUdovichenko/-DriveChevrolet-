import { NextRequest, NextResponse } from "next/server";
import { readJson, writeJson } from "@/lib/fileDb";

type Review = { id: string; name: string; text: string; rating?: number; createdAt: string };
const FILE = "reviews";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = (await req.json()) as Partial<Review>;
  const list = await readJson<Review[]>(FILE, []);
  const idx = list.findIndex((r) => r.id === id);
  if (idx === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const prev = list[idx];
  const next: Review = {
    ...prev,
    ...("name" in body ? { name: String(body.name) } : {}),
    ...("text" in body ? { text: String(body.text) } : {}),
    ...(body.rating !== undefined ? { rating: Number(body.rating) } : {}),
  } as Review;
  list[idx] = next;
  await writeJson(FILE, list);
  return NextResponse.json(next);
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const list = await readJson<Review[]>(FILE, []);
  const next = list.filter((r) => r.id !== id);
  if (next.length === list.length) return NextResponse.json({ error: "Not found" }, { status: 404 });
  await writeJson(FILE, next);
  return NextResponse.json({ ok: true });
}


