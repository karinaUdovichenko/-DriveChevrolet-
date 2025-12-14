import { NextRequest, NextResponse } from "next/server";
import { readJson, writeJson } from "@/lib/fileDb";

type Review = { id: string; name: string; text: string; rating?: number; createdAt: string };
const FILE = "reviews";

export async function GET() {
  const list = await readJson<Review[]>(FILE, []);
  return NextResponse.json(list);
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as Partial<Review>;
  if (!body.name || !body.text) {
    return NextResponse.json({ error: "name, text required" }, { status: 400 });
  }
  const list = await readJson<Review[]>(FILE, []);
  const item: Review = {
    id: crypto.randomUUID(),
    name: String(body.name),
    text: String(body.text),
    rating: body.rating ? Number(body.rating) : undefined,
    createdAt: new Date().toISOString(),
  };
  list.unshift(item);
  await writeJson(FILE, list);
  return NextResponse.json(item, { status: 201 });
}


